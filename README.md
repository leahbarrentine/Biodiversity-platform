# Biodiversity Data Processing Platform

A full-stack web application for processing large amounts of biodiversity data and providing AI-powered policy suggestions for governments worldwide.

## Features

- **CSV Data Upload**: Upload and process large biodiversity datasets
- **AI Analysis Engine**: Comprehensive analysis of species, populations, threats, and habitats
- **Government Suggestions**: AI-generated policy recommendations based on data insights
- **Interactive Dashboard**: Visualize biodiversity metrics and trends
- **Real-time Processing**: Instant data processing and analysis

## Tech Stack

### Frontend
- Next.js 16 (React)
- TypeScript
- Tailwind CSS
- Turbopack

### Backend
- Node.js
- Express.js
- TypeScript
- SQLite database
- CSV processing

## Project Structure

```
biodiversity-platform/
├── frontend/           # Next.js application
│   ├── app/           # App router pages
│   │   ├── page.tsx           # Home page
│   │   ├── upload/            # Data upload page
│   │   ├── dashboard/         # Analytics dashboard
│   │   └── suggestions/       # AI suggestions page
│   └── package.json
├── backend/           # Express API server
│   ├── src/
│   │   ├── server.ts          # Main server file
│   │   ├── database.ts        # SQLite setup
│   │   ├── routes/            # API routes
│   │   └── services/          # Analysis engine
│   └── package.json
├── database/          # SQLite database storage
└── sample_data.csv    # Sample biodiversity dataset
```

## Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

1. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

## Running the Application

### Start Backend Server
```bash
cd backend
npm run dev
```
Backend runs on: http://localhost:5001

### Start Frontend Server
```bash
cd frontend
npm run dev
```
Frontend runs on: http://localhost:3000

## Usage

1. **Upload Data**
   - Go to http://localhost:3000
   - Click "Upload Dataset"
   - Upload a CSV file with biodiversity data
   - Sample file provided: `sample_data.csv`

2. **View Dashboard**
   - Select a dataset from the dashboard
   - View species counts, populations, and metrics
   - Click "Run AI Analysis" for detailed insights

3. **Review Suggestions**
   - Navigate to the Suggestions page
   - View AI-generated policy recommendations
   - Filter by priority level (High/Medium/Low)

## CSV Data Format

Your CSV files should include these columns:

| Column Name | Description | Required |
|------------|-------------|----------|
| species_name | Name of the species | Yes |
| location | Geographic location | Yes |
| latitude | Latitude coordinate | Optional |
| longitude | Longitude coordinate | Optional |
| population | Population count | Optional |
| threat_level | Conservation status | Optional |
| habitat_type | Type of habitat | Optional |
| observed_date | Date of observation | Optional |

### Example CSV Format
```csv
species_name,location,latitude,longitude,population,threat_level,habitat_type,observed_date
African Elephant,Kenya,0.0236,-37.9062,15000,Vulnerable,Savanna,2024-01-15
Mountain Gorilla,Rwanda,-1.4697,29.5264,1063,Critically Endangered,Mountain Forest,2024-01-20
```

## API Endpoints

### Data Management
- `POST /api/data/upload` - Upload CSV file
- `GET /api/data/datasets` - List all datasets
- `GET /api/data/datasets/:id` - Get dataset details

### Analysis
- `POST /api/analysis/analyze/:datasetId` - Run analysis
- `GET /api/analysis/results/:datasetId` - Get analysis results
- `GET /api/analysis/suggestions/:datasetId` - Get AI suggestions

## Analysis Features

The AI analysis engine provides:

1. **Species Diversity Analysis**
   - Unique species count
   - Population distributions
   - Regional diversity metrics

2. **Threat Assessment**
   - Classification by threat level
   - Critical species identification
   - Habitat vulnerability analysis

3. **Regional Analysis**
   - Biodiversity hotspot identification
   - Geographic distribution patterns
   - Regional conservation priorities

4. **AI Recommendations**
   - High-priority conservation actions
   - Habitat restoration suggestions
   - Policy implementation guidelines
   - Resource allocation recommendations

## Database Schema

### Tables
- **datasets**: Uploaded dataset metadata
- **biodiversity_data**: Individual species records
- **analysis_results**: Analysis outputs
- **suggestions**: AI-generated recommendations

## Development

### Build for Production

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

**Backend:**
```bash
cd backend
npm run build
npm start
```

## License

This project is open source and available for government and research use.

## Support

For questions or issues, please refer to the documentation or create an issue in the project repository.