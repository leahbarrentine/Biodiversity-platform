import { Router } from 'express';
import multer from 'multer';
import csvParser from 'csv-parser';
import fs from 'fs';
import { getDatabase } from '../database';

export const dataRouter = Router();

const upload = multer({ dest: 'uploads/' });

// Upload CSV file
dataRouter.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const db = getDatabase();
    const datasetName = req.body.name || req.file.originalname;
    
    // Insert dataset record
    const result = db.prepare(
      'INSERT INTO datasets (name, filename) VALUES (?, ?)'
    ).run(datasetName, req.file.originalname);
    
    const datasetId = result.lastInsertRowid;
    const rows: any[] = [];

    // Parse CSV
    fs.createReadStream(req.file.path)
      .pipe(csvParser())
      .on('data', (row) => {
        rows.push(row);
      })
      .on('end', () => {
        // Insert data rows
        const insert = db.prepare(`
          INSERT INTO biodiversity_data 
          (dataset_id, species_name, location, latitude, longitude, population, threat_level, habitat_type, observed_date)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);

        const insertMany = db.transaction((data: any[]) => {
          for (const row of data) {
            insert.run(
              datasetId,
              row.species_name || row.species,
              row.location,
              parseFloat(row.latitude) || null,
              parseFloat(row.longitude) || null,
              parseInt(row.population) || null,
              row.threat_level || 'unknown',
              row.habitat_type || row.habitat,
              row.observed_date || row.date
            );
          }
        });

        insertMany(rows);

        // Update dataset status
        db.prepare('UPDATE datasets SET row_count = ?, status = ? WHERE id = ?')
          .run(rows.length, 'completed', datasetId);

        // Clean up uploaded file
        fs.unlinkSync(req.file!.path);

        res.json({
          success: true,
          datasetId,
          rowCount: rows.length,
          message: 'Data uploaded and processed successfully'
        });
      })
      .on('error', (error) => {
        console.error('CSV parsing error:', error);
        res.status(500).json({ error: 'Failed to parse CSV file' });
      });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to upload data' });
  }
});

// Get all datasets
dataRouter.get('/datasets', (req, res) => {
  try {
    const db = getDatabase();
    const datasets = db.prepare('SELECT * FROM datasets ORDER BY uploaded_at DESC').all();
    res.json(datasets);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch datasets' });
  }
});

// Get dataset by ID
dataRouter.get('/datasets/:id', (req, res) => {
  try {
    const db = getDatabase();
    const dataset = db.prepare('SELECT * FROM datasets WHERE id = ?').get(req.params.id);
    
    if (!dataset) {
      return res.status(404).json({ error: 'Dataset not found' });
    }

    const data = db.prepare('SELECT * FROM biodiversity_data WHERE dataset_id = ? LIMIT 100')
      .all(req.params.id);

    res.json({ dataset, data });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dataset' });
  }
});