import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-black mb-4">
            Biodiversity Data Processing Platform
          </h1>
          <p className="text-xl text-black max-w-2xl mx-auto">
            Process large amounts of biodiversity data and receive AI-powered suggestions
            for governments worldwide
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h2 className="text-2xl font-bold text-black mb-4">Upload Data</h2>
            <p className="text-black mb-6">
              Upload CSV files containing biodiversity data for comprehensive analysis
            </p>
            <Link 
              href="/upload"
              className="block w-full bg-green-600 text-white text-center py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Upload Dataset
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">📈</div>
            <h2 className="text-2xl font-bold text-black mb-4">View Analysis</h2>
            <p className="text-black mb-6">
              Explore visualizations and insights from your biodiversity data
            </p>
            <Link 
              href="/dashboard"
              className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              View Dashboard
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🌍</div>
            <h2 className="text-2xl font-bold text-black mb-4">AI Suggestions</h2>
            <p className="text-black mb-6">
              Get government policy recommendations based on data analysis
            </p>
            <Link 
              href="/suggestions"
              className="block w-full bg-purple-600 text-white text-center py-3 rounded-lg hover:bg-purple-700 transition-colors"
            >
              View Suggestions
            </Link>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-black mb-8">Key Features</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-bold text-black mb-2">CSV Upload</h4>
              <p className="text-sm text-black">Support for large biodiversity datasets</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-bold text-black mb-2">Data Analysis</h4>
              <p className="text-sm text-black">Comprehensive species and habitat analysis</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-bold text-black mb-2">Visualizations</h4>
              <p className="text-sm text-black">Interactive charts and regional maps</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h4 className="font-bold text-black mb-2">AI Recommendations</h4>
              <p className="text-sm text-black">Policy suggestions for conservation</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}