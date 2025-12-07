import React, { useState } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import AnalysisDisplay from './components/AnalysisDisplay';
import { AnalysisState } from './types';
import { analyzeStreetImage } from './services/geminiService';

function App() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    status: 'idle',
    data: null,
    errorMessage: null,
  });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageSelected = async (base64: string) => {
    setSelectedImage(base64);
    setAnalysisState({ status: 'analyzing', data: null, errorMessage: null });

    try {
      const result = await analyzeStreetImage(base64);
      setAnalysisState({ status: 'success', data: result, errorMessage: null });
    } catch (error) {
      setAnalysisState({ 
        status: 'error', 
        data: null, 
        errorMessage: error instanceof Error ? error.message : "An unexpected error occurred."
      });
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setAnalysisState({ status: 'idle', data: null, errorMessage: null });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900 text-slate-50 font-sans selection:bg-blue-500/30">
      <Header />

      <main className="flex-grow flex flex-col items-center p-4 sm:p-6 lg:p-8 w-full max-w-5xl mx-auto">
        
        {/* Intro Text */}
        {analysisState.status === 'idle' && (
           <div className="text-center mb-8 sm:mb-12 animate-fade-in">
             <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
               See the Street in <span className="text-blue-400">Detail</span>
             </h2>
             <p className="text-slate-400 max-w-lg mx-auto text-lg">
               Upload a street scene. AI will detect objects, count people, and describe the environment instantly.
             </p>
           </div>
        )}

        {/* Content Area */}
        <div className="w-full">
          {analysisState.status === 'idle' && (
            <ImageUploader onImageSelected={handleImageSelected} />
          )}

          {analysisState.status === 'analyzing' && selectedImage && (
            <div className="flex flex-col items-center justify-center w-full py-12 animate-fade-in">
              <div className="relative w-64 h-64 rounded-xl overflow-hidden shadow-2xl border border-blue-500/30 mb-8">
                <img 
                  src={`data:image/jpeg;base64,${selectedImage}`} 
                  alt="Analyzing..." 
                  className="w-full h-full object-cover opacity-60"
                />
                {/* Scanning Effect */}
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.8)] animate-scan"></div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 border-4 border-t-blue-500 border-r-transparent border-b-blue-500 border-l-transparent rounded-full animate-spin"></div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Analyzing Scene...</h3>
              <p className="text-slate-400 text-sm">Identifying objects and people</p>
            </div>
          )}

          {analysisState.status === 'error' && (
            <div className="w-full max-w-xl mx-auto text-center p-8 bg-red-900/20 border border-red-800 rounded-2xl animate-fade-in">
              <div className="w-16 h-16 bg-red-900/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Analysis Failed</h3>
              <p className="text-red-200 mb-6">{analysisState.errorMessage}</p>
              <button 
                onClick={handleReset}
                className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-medium transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {analysisState.status === 'success' && analysisState.data && (
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               {/* Original Image Side Display for Large Screens */}
               <div className="lg:col-span-1">
                 <div className="rounded-xl overflow-hidden border border-slate-700 shadow-lg sticky top-24">
                   <img 
                     src={`data:image/jpeg;base64,${selectedImage}`} 
                     alt="Analyzed Street" 
                     className="w-full h-auto object-cover"
                   />
                   <div className="p-3 bg-slate-800 border-t border-slate-700">
                     <p className="text-xs text-slate-400 text-center uppercase tracking-widest font-semibold">Source Image</p>
                   </div>
                 </div>
               </div>
               
               {/* Results Column */}
               <div className="lg:col-span-2">
                 <AnalysisDisplay data={analysisState.data} onReset={handleReset} />
               </div>
             </div>
          )}
        </div>
      </main>
      
      <footer className="py-6 text-center text-slate-600 text-sm">
         <p>&copy; {new Date().getFullYear()} StreetSight. Built with React & Gemini API.</p>
      </footer>
    </div>
  );
}

export default App;
