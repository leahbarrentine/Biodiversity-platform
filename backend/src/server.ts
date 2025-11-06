import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { initDatabase } from './database';
import { dataRouter } from './routes/data';
import { analysisRouter } from './routes/analysis';

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initDatabase();

// File upload configuration
const upload = multer({ 
  dest: 'uploads/',
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

// Routes
app.use('/api/data', dataRouter);
app.use('/api/analysis', analysisRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});