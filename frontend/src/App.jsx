import React from 'react';
import EducationModule from './components/EducationModule';
import CompressionTool from './components/CompressionTool';
import { Layers } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen pb-16">
      <header className="bg-gradient-to-r from-indigo-700 to-purple-800 text-white shadow-md mb-8">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex items-center gap-4">
          <div className="bg-white/20 p-2 rounded-lg">
            <Layers className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">DCT Explorer</h1>
            <p className="text-indigo-200 text-sm font-medium">Interactive Matrix & Image Compression</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Tool Section */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Try It Yourself</h2>
            <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto">
              Upload an image, adjust the quality, and see the mathematics of compression happen in real time.
            </p>
          </div>
          <CompressionTool />
        </section>

        {/* Education Section */}
        <section className="pt-12 border-t border-gray-200">
          <EducationModule />
        </section>
      </main>
    </div>
  );
}

export default App;
