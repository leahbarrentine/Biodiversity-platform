import { Router } from 'express';
import { getDatabase } from '../database';
import { analyzeDataset, generateSuggestions } from '../services/analysisEngine';

export const analysisRouter = Router();

// Analyze dataset
analysisRouter.post('/analyze/:datasetId', async (req, res) => {
  try {
    const { datasetId } = req.params;
    const db = getDatabase();

    // Get dataset data
    const data = db.prepare('SELECT * FROM biodiversity_data WHERE dataset_id = ?')
      .all(datasetId);

    if (data.length === 0) {
      return res.status(404).json({ error: 'Dataset not found or empty' });
    }

    // Perform analysis
    const analysisResults = analyzeDataset(data);

    // Store analysis results
    db.prepare(`
      INSERT INTO analysis_results (dataset_id, analysis_type, results)
      VALUES (?, 'comprehensive', ?)
    `).run(datasetId, JSON.stringify(analysisResults));

    // Generate suggestions
    const suggestions = generateSuggestions(data, analysisResults);

    // Store suggestions
    const insertSuggestion = db.prepare(`
      INSERT INTO suggestions (dataset_id, region, priority_level, suggestion_text, category)
      VALUES (?, ?, ?, ?, ?)
    `);

    for (const suggestion of suggestions) {
      insertSuggestion.run(
        datasetId,
        suggestion.region,
        suggestion.priority,
        suggestion.text,
        suggestion.category
      );
    }

    res.json({
      success: true,
      analysis: analysisResults,
      suggestions
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze dataset' });
  }
});

// Get analysis results
analysisRouter.get('/results/:datasetId', (req, res) => {
  try {
    const db = getDatabase();
    const results = db.prepare(`
      SELECT * FROM analysis_results 
      WHERE dataset_id = ? 
      ORDER BY created_at DESC
    `).all(req.params.datasetId);

    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analysis results' });
  }
});

// Get suggestions
analysisRouter.get('/suggestions/:datasetId', (req, res) => {
  try {
    const db = getDatabase();
    const suggestions = db.prepare(`
      SELECT * FROM suggestions 
      WHERE dataset_id = ? 
      ORDER BY priority_level DESC, created_at DESC
    `).all(req.params.datasetId);

    res.json(suggestions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch suggestions' });
  }
});