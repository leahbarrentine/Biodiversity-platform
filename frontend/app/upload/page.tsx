'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [datasetName, setDatasetName] = useState('');
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      if (!datasetName) {
        setDatasetName(e.target.files[0].name.replace('.csv', ''));
      }
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file');
      return;
    }

    setUploading(true);
    setError('');
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('name', datasetName);

    try {
      const response = await fetch('http://localhost:5001/api/data/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setResult(data);
        setFile(null);
        setDatasetName('');
      } else {
        setError(data.error || 'Upload failed');
      }
    } catch (err) {
      setError('Failed to connect to server. Make sure the backend is running on localhost:5000');
    } finally {
      setUploading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="mb-8">
          <Link href="/" className="text-blue-600 hover:underline">← Back to Home</Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold mb-6">Upload Biodiversity Data</h1>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dataset Name
            </label>
            <input
              type="text"
              value={datasetName}
              onChange={(e) => setDatasetName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="Enter dataset name"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              CSV File
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer inline-flex flex-col items-center"
              >
                <div className="text-4xl mb-2">📁</div>
                <span className="text-blue-600 hover:text-blue-700 font-medium">
                  Choose CSV file
                </span>
                <span className="text-sm text-gray-500 mt-1">
                  or drag and drop here
                </span>
              </label>
              {file && (
                <div className="mt-4 text-sm text-gray-600">
                  Selected: {file.name}
                </div>
              )}
            </div>
          </div>

          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {uploading ? 'Uploading...' : 'Upload and Process'}
          </button>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          {result && (
            <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-lg">
              <h3 className="font-bold text-green-900 mb-3">Upload Successful!</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Dataset ID:</strong> {result.datasetId}</p>
                <p><strong>Rows Processed:</strong> {result.rowCount}</p>
                <p className="text-green-700">{result.message}</p>
              </div>
              <div className="mt-4 flex gap-3">
                <Link
                  href={`/dashboard?dataset=${result.datasetId}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  View Dashboard
                </Link>
                <button
                  onClick={() => setResult(null)}
                  className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Upload Another
                </button>
              </div>
            </div>
          )}

          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-bold text-blue-900 mb-2">CSV Format Requirements:</h3>
            <p className="text-sm text-blue-800 mb-2">Your CSV file should include the following columns:</p>
            <ul className="text-sm text-blue-700 space-y-1 ml-4">
              <li>• species_name or species</li>
              <li>• location</li>
              <li>• latitude, longitude (optional)</li>
              <li>• population (optional)</li>
              <li>• threat_level (optional)</li>
              <li>• habitat_type or habitat (optional)</li>
              <li>• observed_date or date (optional)</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}