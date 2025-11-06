interface BiodiversityRecord {
  species_name: string;
  location: string;
  population: number;
  threat_level: string;
  habitat_type: string;
  latitude: number;
  longitude: number;
}

export function analyzeDataset(data: BiodiversityRecord[]) {
  // Species diversity analysis
  const speciesCount = new Set(data.map(d => d.species_name)).size;
  const speciesByLocation = groupBy(data, 'location');
  
  // Threat level analysis
  const threatLevels = groupBy(data, 'threat_level');
  const criticalSpecies = data.filter(d => 
    d.threat_level?.toLowerCase().includes('critical') || 
    d.threat_level?.toLowerCase().includes('endangered')
  );

  // Population analysis
  const totalPopulation = data.reduce((sum, d) => sum + (d.population || 0), 0);
  const avgPopulation = totalPopulation / data.length;

  // Habitat analysis
  const habitatTypes = groupBy(data, 'habitat_type');
  const mostThreatenedHabitats = Object.entries(habitatTypes)
    .map(([habitat, records]) => ({
      habitat,
      count: records.length,
      criticalCount: records.filter((r: any) => 
        r.threat_level?.toLowerCase().includes('critical')
      ).length
    }))
    .sort((a, b) => b.criticalCount - a.criticalCount);

  // Regional analysis
  const regions = groupBy(data, 'location');
  const regionalStats = Object.entries(regions).map(([location, records]) => ({
    location,
    speciesCount: new Set(records.map((r: any) => r.species_name)).size,
    totalPopulation: records.reduce((sum: number, r: any) => sum + (r.population || 0), 0),
    criticalSpecies: records.filter((r: any) => 
      r.threat_level?.toLowerCase().includes('critical')
    ).length
  }));

  return {
    overview: {
      totalRecords: data.length,
      uniqueSpecies: speciesCount,
      totalPopulation,
      averagePopulation: avgPopulation,
      criticalSpeciesCount: criticalSpecies.length
    },
    threatAnalysis: {
      byLevel: Object.entries(threatLevels).map(([level, records]) => ({
        level,
        count: records.length,
        percentage: (records.length / data.length) * 100
      })),
      criticalSpecies: criticalSpecies.slice(0, 10).map(s => ({
        species: s.species_name,
        location: s.location,
        population: s.population
      }))
    },
    habitatAnalysis: {
      types: Object.keys(habitatTypes),
      mostThreatened: mostThreatenedHabitats.slice(0, 5)
    },
    regionalAnalysis: regionalStats.sort((a, b) => b.criticalSpecies - a.criticalSpecies)
  };
}

export function generateSuggestions(data: BiodiversityRecord[], analysis: any) {
  const suggestions = [];

  // Critical species protection
  if (analysis.overview.criticalSpeciesCount > 0) {
    const regions = new Set(
      data
        .filter(d => d.threat_level?.toLowerCase().includes('critical'))
        .map(d => d.location)
    );

    for (const region of regions) {
      suggestions.push({
        region,
        priority: 'HIGH',
        category: 'Conservation',
        text: `Immediate conservation action needed in ${region}. Establish protected areas and implement species recovery programs for critically endangered species.`
      });
    }
  }

  // Habitat restoration
  for (const habitat of analysis.habitatAnalysis.mostThreatened.slice(0, 3)) {
    if (habitat.criticalCount > 0) {
      suggestions.push({
        region: 'Multi-regional',
        priority: 'HIGH',
        category: 'Habitat Restoration',
        text: `Restore and protect ${habitat.habitat} habitats. ${habitat.criticalCount} critical species depend on this ecosystem.`
      });
    }
  }

  // Regional biodiversity hotspots
  const hotspots = analysis.regionalAnalysis.filter((r: any) => r.speciesCount > 10);
  for (const hotspot of hotspots.slice(0, 3)) {
    suggestions.push({
      region: hotspot.location,
      priority: 'MEDIUM',
      category: 'Biodiversity Hotspot',
      text: `${hotspot.location} is a biodiversity hotspot with ${hotspot.speciesCount} species. Establish monitoring programs and restrict development.`
    });
  }

  // Population monitoring
  const lowPopulations = data.filter(d => d.population && d.population < 100);
  if (lowPopulations.length > 0) {
    const locations = new Set(lowPopulations.map(d => d.location));
    for (const location of Array.from(locations).slice(0, 3)) {
      suggestions.push({
        region: location,
        priority: 'MEDIUM',
        category: 'Population Monitoring',
        text: `Implement breeding programs and population monitoring in ${location} for species with <100 individuals.`
      });
    }
  }

  // General recommendations
  suggestions.push({
    region: 'Global',
    priority: 'MEDIUM',
    category: 'Policy',
    text: 'Strengthen environmental protection laws and increase funding for biodiversity research and conservation programs.'
  });

  suggestions.push({
    region: 'Global',
    priority: 'LOW',
    category: 'Education',
    text: 'Launch public awareness campaigns about biodiversity conservation and sustainable practices.'
  });

  return suggestions;
}

function groupBy(array: any[], key: string) {
  return array.reduce((result, item) => {
    const group = item[key] || 'Unknown';
    if (!result[group]) {
      result[group] = [];
    }
    result[group].push(item);
    return result;
  }, {});
}