import React from 'react';
import { AnalysisResult } from '../types';

interface AnalysisDisplayProps {
  data: AnalysisResult;
  onReset: () => void;
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ data, onReset }) => {
  return (
    <div className="space-y-6 w-full animate-fade-in-up">
      
      {/* Summary Section */}
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
        <h2 className="text-lg font-semibold text-blue-200 mb-2 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Scene Summary
        </h2>
        <p className="text-slate-200 leading-relaxed text-lg">
          {data.summary}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Detected Objects */}
        <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
          <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-4 flex items-center justify-between">
            <span>Detected Objects</span>
            <span className="bg-slate-700 text-white text-xs py-1 px-2 rounded-full">{data.objects.length}</span>
          </h3>
          {data.objects.length === 0 ? (
            <p className="text-slate-500 italic text-sm">No specific objects detected.</p>
          ) : (
            <ul className="space-y-3">
              {data.objects.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors">
                  <span className="mt-1 w-2 h-2 rounded-full bg-teal-400 shrink-0"></span>
                  <div>
                    <div className="font-medium text-slate-200">{obj.label}</div>
                    <div className="text-xs text-slate-400">{obj.details}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* People Stats */}
        <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
          <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
             <span>People Analysis</span>
          </h3>
          
          <div className="space-y-4">
            {data.people.length === 0 || data.people.every(p => p.count === 0) ? (
               <div className="flex flex-col items-center justify-center h-32 text-slate-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <p className="text-sm italic">No people detected</p>
               </div>
            ) : (
              data.people.map((group, idx) => (
                <div key={idx} className="bg-slate-700/50 p-4 rounded-lg">
                   <div className="flex items-center justify-between mb-3">
                      <span className="text-slate-300 font-medium">Count</span>
                      <span className="text-2xl font-bold text-amber-400">{group.count}</span>
                   </div>
                   <div>
                      <span className="text-xs text-slate-400 uppercase tracking-wide">Approximate Positions</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {group.positions.map((pos, pIdx) => (
                          <span key={pIdx} className="px-2 py-1 bg-amber-500/10 text-amber-300 border border-amber-500/20 text-xs rounded-md">
                            {pos}
                          </span>
                        ))}
                      </div>
                   </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <button 
        onClick={onReset}
        className="w-full py-4 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition-colors flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
        Analyze Another Image
      </button>
    </div>
  );
};

export default AnalysisDisplay;
