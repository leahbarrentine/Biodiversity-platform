'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function SuggestionsPage() {
  const searchParams = useSearchParams();
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const datasetId = searchParams.get('dataset');

  useEffect(() => {
    if (datasetId) {
      fetchSuggestions(datasetId);
    }
  }, [datasetId]);

  const fetchSuggestions = async (id: string) => {
    try {
      const response = await fetch(`http://localhost:5001/api/analysis/suggestions/${id}`);
      const data = await response.json();
      setSuggestions(data);
    } catch (error) {
      console.error('Failed to fetch suggestions');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH':
        return 'bg-red-100 border-red-500 text-red-900';
      case 'MEDIUM':
        return 'bg-yellow-100 border-yellow-500 text-yellow-900';
      case 'LOW':
        return 'bg-green-100 border-green-500 text-green-900';
      default:
        return 'bg-gray-100 border-gray-500 text-gray-900';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Conservation':
        return '🛡️';
      case 'Habitat Restoration':
        return '🌳';
      case 'Biodiversity Hotspot':
        return '🌺';
      case 'Population Monitoring':
        return '📊';
      case 'Policy':
        return '📋';
      case 'Education':
        return '📚';
      default:
        return '💡';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading suggestions...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8">
          <Link href="/dashboard" className="text-blue-600 hover:underline">← Back to Dashboard</Link>
        </div>

        <h1 className="text-4xl font-bold mb-4">AI-Powered Government Suggestions</h1>
        <p className="text-xl text-gray-600 mb-8">
          Evidence-based policy recommendations for biodiversity conservation
        </p>

        {suggestions.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold mb-4">No Suggestions Available</h2>
            <p className="text-gray-600 mb-6">
              Run an analysis on a dataset first to generate AI-powered suggestions
            </p>
            <Link
              href="/dashboard"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-sm text-gray-600">Total Suggestions</div>
                <div className="text-3xl font-bold">{suggestions.length}</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg shadow">
                <div className="text-sm text-gray-600">High Priority</div>
                <div className="text-3xl font-bold text-red-700">
                  {suggestions.filter(s => s.priority_level === 'HIGH').length}
                </div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg shadow">
                <div className="text-sm text-gray-600">Medium Priority</div>
                <div className="text-3xl font-bold text-yellow-700">
                  {suggestions.filter(s => s.priority_level === 'MEDIUM').length}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {suggestions.map((suggestion) => (
                <div
                  key={suggestion.id}
                  className={`bg-white rounded-lg shadow-lg p-6 border-l-4 ${getPriorityColor(suggestion.priority_level)}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">{getCategoryIcon(suggestion.category)}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${getPriorityColor(suggestion.priority_level)}`}>
                          {suggestion.priority_level} PRIORITY
                        </span>
                        <span className="text-sm text-gray-600">{suggestion.category}</span>
                      </div>
                      <h3 className="text-lg font-bold mb-2">
                        Region: {suggestion.region}
                      </h3>
                      <p className="text-gray-700 leading-relaxed">
                        {suggestion.suggestion_text}
                      </p>
                      <div className="mt-3 text-sm text-gray-500">
                        Generated: {new Date(suggestion.created_at).toLocaleString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-bold text-blue-900 mb-2">How to Use These Suggestions</h3>
              <ul className="text-sm text-blue-800 space-y-2">
                <li>• Review high-priority suggestions first - these indicate critical conservation needs</li>
                <li>• Consider regional context and available resources when implementing recommendations</li>
                <li>• Use these suggestions as a starting point for policy discussions and strategic planning</li>
                <li>• Combine with expert consultation and local knowledge for best results</li>
                <li>• Track implementation progress and update data regularly for continuous improvement</li>
              </ul>
            </div>
          </>
        )}
      </div>
    </main>
  );
}