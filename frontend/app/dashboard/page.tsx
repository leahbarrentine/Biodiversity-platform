'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const [datasets, setDatasets] = useState<any[]>([]);
  const [selectedDataset, setSelectedDataset] = useState<any>(null);
  const [data, setData] = useState<any[]>([]);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    fetchDatasets();
  }, []);

  useEffect(() => {
    const datasetId = searchParams.get('dataset');
    if (datasetId && datasets.length > 0) {
      const dataset = datasets.find(d => d.id === parseInt(datasetId));
      if (dataset) {
        fetchDatasetDetails(datasetId);
      }
    }
  }, [searchParams, datasets]);

  const fetchDatasets = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/data/datasets');
      const data = await response.json();
      setDatasets(data);
    } catch (error) {
      console.error('Failed to fetch datasets');
    } finally {
      setLoading(false);
    }
  };

  const fetchDatasetDetails = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:5001/api/data/datasets/${id}`);
      const result = await response.json();
      setSelectedDataset(result.dataset);
      setData(result.data);
    } catch (error) {
      console.error('Failed to fetch dataset details');
    }
  };

  const runAnalysis = async (datasetId: number) => {
    setAnalyzing(true);
    try {
      const response = await fetch(`http://localhost:5001/api/analysis/analyze/${datasetId}`, {
        method: 'POST'
      });
      const result = await response.json();
      setAnalysis(result.analysis);
    } catch (error) {
      console.error('Analysis failed');
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Link href="/" className="text-blue-600 hover:underline">← Back to Home</Link>
        </div>

        <h1 className="text-4xl font-bold mb-8">Data Dashboard</h1>

        {datasets.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h2 className="text-2xl font-bold mb-4">No Datasets Yet</h2>
            <p className="text-gray-600 mb-6">Upload your first biodiversity dataset to get started</p>
            <Link
              href="/upload"
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
            >
              Upload Dataset
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Dataset List */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-bold mb-4">Datasets</h2>
                <div className="space-y-2">
                  {datasets.map((dataset) => (
                    <button
                      key={dataset.id}
                      onClick={() => fetchDatasetDetails(dataset.id.toString())}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        selectedDataset?.id === dataset.id
                          ? 'bg-blue-100 border-2 border-blue-500'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <div className="font-medium truncate">{dataset.name}</div>
                      <div className="text-sm text-gray-600">{dataset.row_count} rows</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dataset Details */}
            <div className="lg:col-span-3">
              {selectedDataset ? (
                <div className="space-y-6">
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <h2 className="text-2xl font-bold mb-4">{selectedDataset.name}</h2>
                    <div className="grid md:grid-cols-3 gap-4 mb-6">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600">Total Records</div>
                        <div className="text-2xl font-bold">{selectedDataset.row_count}</div>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600">Status</div>
                        <div className="text-2xl font-bold capitalize">{selectedDataset.status}</div>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <div className="text-sm text-gray-600">Uploaded</div>
                        <div className="text-sm font-medium">
                          {new Date(selectedDataset.uploaded_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => runAnalysis(selectedDataset.id)}
                      disabled={analyzing}
                      className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 disabled:bg-gray-400"
                    >
                      {analyzing ? 'Analyzing...' : 'Run AI Analysis'}
                    </button>
                  </div>

                  {/* Analysis Results */}
                  {analysis && (
                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <h3 className="text-xl font-bold mb-4">Analysis Results</h3>
                      
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <div className="text-sm text-gray-600">Unique Species</div>
                          <div className="text-2xl font-bold">{analysis.overview.uniqueSpecies}</div>
                        </div>
                        <div className="bg-green-50 p-4 rounded-lg">
                          <div className="text-sm text-gray-600">Total Population</div>
                          <div className="text-2xl font-bold">{analysis.overview.totalPopulation.toLocaleString()}</div>
                        </div>
                        <div className="bg-red-50 p-4 rounded-lg">
                          <div className="text-sm text-gray-600">Critical Species</div>
                          <div className="text-2xl font-bold">{analysis.overview.criticalSpeciesCount}</div>
                        </div>
                        <div className="bg-yellow-50 p-4 rounded-lg">
                          <div className="text-sm text-gray-600">Habitats</div>
                          <div className="text-2xl font-bold">{analysis.habitatAnalysis.types.length}</div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <h4 className="font-bold mb-2">Threat Levels</h4>
                          <div className="space-y-2">
                            {analysis.threatAnalysis.byLevel.map((level: any) => (
                              <div key={level.level} className="flex items-center gap-3">
                                <div className="w-32 text-sm">{level.level || 'Unknown'}</div>
                                <div className="flex-1 bg-gray-200 rounded-full h-6">
                                  <div
                                    className="bg-blue-600 h-6 rounded-full flex items-center justify-end pr-2 text-white text-xs font-bold"
                                    style={{ width: `${level.percentage}%` }}
                                  >
                                    {level.count}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <Link
                          href={`/suggestions?dataset=${selectedDataset.id}`}
                          className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
                        >
                          View AI Suggestions →
                        </Link>
                      </div>
                    </div>
                  )}

                  {/* Sample Data */}
                  <div className="bg-white rounded-lg shadow-lg p-6">
                    <h3 className="text-xl font-bold mb-4">Sample Data (first 10 rows)</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="p-2 text-left">Species</th>
                            <th className="p-2 text-left">Location</th>
                            <th className="p-2 text-left">Population</th>
                            <th className="p-2 text-left">Threat Level</th>
                            <th className="p-2 text-left">Habitat</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.slice(0, 10).map((row, idx) => (
                            <tr key={idx} className="border-t">
                              <td className="p-2">{row.species_name}</td>
                              <td className="p-2">{row.location}</td>
                              <td className="p-2">{row.population || 'N/A'}</td>
                              <td className="p-2">{row.threat_level}</td>
                              <td className="p-2">{row.habitat_type || 'N/A'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-lg p-12 text-center">
                  <div className="text-6xl mb-4">👈</div>
                  <h2 className="text-2xl font-bold mb-4">Select a Dataset</h2>
                  <p className="text-gray-600">Choose a dataset from the left to view details and analysis</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}