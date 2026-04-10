import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UploadCloud, Image as ImageIcon, Download, Settings2, Activity } from 'lucide-react';

const CompressionTool = () => {
  const [file, setFile] = useState(null);
  const [originalUrl, setOriginalUrl] = useState(null);
  const [quality, setQuality] = useState(50);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setOriginalUrl(URL.createObjectURL(selected));
      setResult(null); // Reset
    }
  };

  const handleCompress = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('image', file);
    formData.append('quality', quality);

    try {
      const response = await axios.post(import.meta.env.VITE_API_URL + '/api/compress', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResult(response.data);
    } catch (error) {
      console.error('Compression failed:', error);
      alert('Failed to compress image. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  // Re-compress automatically when quality changes, after a short debounce to prevent spamming
  useEffect(() => {
    if (file) {
      const timer = setTimeout(() => {
        handleCompress();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [quality, file]);

  const formatSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const ratio = result ? ((1 - (result.compressedSize / result.originalSize)) * 100).toFixed(1) : 0;

  return (
    <div className="max-w-6xl mx-auto my-8 space-y-8">
      {/* Controls Card */}
      <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
        
        <div className="w-full md:w-1/3 flex flex-col items-center justify-center p-6 border-2 border-dashed border-indigo-200 rounded-xl bg-indigo-50/50 hover:bg-indigo-50 transition-colors relative cursor-pointer" onClick={() => document.getElementById('file-upload').click()}>
          <UploadCloud className="w-12 h-12 text-indigo-500 mb-3" />
          <h3 className="font-medium text-gray-800">Upload Image</h3>
          <p className="text-sm text-gray-500 mt-1">JPG or PNG (max 5MB)</p>
          <input id="file-upload" type="file" accept="image/jpeg, image/png" className="hidden" onChange={handleFileChange} />
        </div>

        <div className="w-full md:w-2/3 space-y-6">
          <div className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <Settings2 className="text-indigo-600 w-5 h-5"/>
              <label className="font-semibold text-gray-700">Compression Quality</label>
            </div>
            <span className="font-bold text-indigo-600 bg-indigo-100 px-3 py-1 rounded-full">{quality}%</span>
          </div>
          
          <input 
            type="range" 
            min="1" 
            max="100" 
            value={quality} 
            onChange={(e) => setQuality(e.target.value)} 
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="flex justify-between text-xs text-gray-500 font-medium">
            <span>Aggressive (Low Quality)</span>
            <span>Balanced</span>
            <span>Subtle (High Quality)</span>
          </div>
        </div>
      </div>

      {/* Visualizer */}
      {originalUrl && (
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Original Output */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col">
            <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-gray-500"/>
                <h4 className="font-semibold text-gray-700">Original</h4>
              </div>
              {result && <span className="text-sm font-mono bg-gray-200 text-gray-700 px-2 py-1 rounded">{formatSize(result.originalSize)}</span>}
            </div>
            <div className="relative aspect-video bg-gray-100 flex items-center justify-center p-4">
              <img src={originalUrl} alt="Original" className="max-h-full max-w-full object-contain rounded drop-shadow" />
            </div>
          </div>

          {/* Compressed Output */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden flex flex-col">
            <div className="p-4 bg-indigo-50 border-b border-indigo-100 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-600"/>
                <h4 className="font-semibold text-indigo-900">Compressed</h4>
              </div>
              {loading && <span className="text-sm text-indigo-600 animate-pulse font-medium">Compressing...</span>}
              {result && !loading && (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-emerald-600 bg-emerald-100 px-2 py-1 rounded">-{ratio}%</span>
                  <span className="text-sm font-mono bg-indigo-200 text-indigo-900 px-2 py-1 rounded">{formatSize(result.compressedSize)}</span>
                </div>
              )}
            </div>
            <div className="relative aspect-video bg-gray-100 flex items-center justify-center p-4">
              {result?.imageStr ? (
                <img src={result.imageStr} alt="Compressed" className="max-h-full max-w-full object-contain rounded drop-shadow" />
              ) : (
                <div className="text-gray-400 font-medium">
                   {loading ? 'Processing DCT and Quantization...' : 'Awaiting image...'}
                </div>
              )}
            </div>
            {result && !loading && (
              <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-center">
                <a href={result.imageStr} download={`compressed_${quality}.jpg`} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                  <Download className="w-4 h-4"/> Download Result
                </a>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
};

export default CompressionTool;
