import React from 'react';
import type { WaterQualityResponse } from '../types';
import { CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';

interface ResultCardProps {
  result: WaterQualityResponse;
  isLoading: boolean;
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, isLoading }) => {
  const isSafe = result.prediction === 'SAFE';
  
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className={`glass-card p-8 border-t-4 ${isSafe ? 'border-t-green-500' : 'border-t-red-500'}`}>
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <div className={`inline-flex items-center justify-center p-4 rounded-full mb-4 ${isSafe ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {isSafe ? <CheckCircle2 className="w-12 h-12" /> : <AlertTriangle className="w-12 h-12" />}
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Water is {result.prediction}</h2>
            <p className="text-slate-300">
              The ML model classified this sample as {result.prediction}.
            </p>
          </div>
          
          <div className="flex-1 w-full flex justify-center">
            <div className="relative w-48 h-48 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="96" cy="96" r="88" className="stroke-slate-800" strokeWidth="16" fill="none" />
                <circle 
                  cx="96" cy="96" r="88" 
                  className={isSafe ? "stroke-green-500" : "stroke-red-500"} 
                  strokeWidth="16" fill="none" 
                  strokeDasharray={`${2 * Math.PI * 88}`}
                  strokeDashoffset={`${2 * Math.PI * 88 * (1 - result.confidence)}`}
                  strokeLinecap="round"
                  style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
                />
              </svg>
              <div className="absolute text-center">
                <div className="text-3xl font-bold text-white">{(result.confidence * 100).toFixed(1)}%</div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">Confidence</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-slate-700/50">
          <div className="bg-slate-900/50 rounded-xl p-4 flex flex-col items-center justify-center">
            <span className="text-green-400 font-bold text-xl">{(result.probability_safe * 100).toFixed(1)}%</span>
            <span className="text-slate-400 text-sm mt-1">Safe Probability</span>
          </div>
          <div className="bg-slate-900/50 rounded-xl p-4 flex flex-col items-center justify-center">
            <span className="text-red-400 font-bold text-xl">{(result.probability_unsafe * 100).toFixed(1)}%</span>
            <span className="text-slate-400 text-sm mt-1">Unsafe Probability</span>
          </div>
        </div>
      </div>

      <div className="glass-card p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles className="w-24 h-24 text-accent" />
        </div>
        
        <div className="flex items-center gap-3 mb-6 relative z-10">
          <div className="p-2 rounded-lg bg-accent/20 text-accent">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              AI Analysis
              <span className="text-[10px] uppercase tracking-wider bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full font-medium">Powered by Gemini</span>
            </h3>
          </div>
        </div>
        
        <div className="relative z-10">
          {isLoading ? (
            <div className="space-y-3">
              <div className="shimmer h-4 w-3/4 rounded"></div>
              <div className="shimmer h-4 w-full rounded"></div>
              <div className="shimmer h-4 w-5/6 rounded"></div>
            </div>
          ) : (
            <>
              <p className="text-slate-200 text-lg leading-relaxed bg-slate-900/40 p-6 rounded-xl border border-slate-700/50 shadow-inner">
                {result.ai_explanation}
              </p>
              <p className="text-xs text-slate-500 mt-4">
                AI explanation is generated from the ML prediction and supplied parameters and does not replace certified laboratory testing.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
