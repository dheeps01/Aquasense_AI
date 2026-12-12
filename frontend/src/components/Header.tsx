import React from 'react';
import { Droplet, Network, Zap } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg shadow-primary-500/30">
            <Droplet className="w-5 h-5 text-white" />
            <div className="absolute -bottom-1 -right-1 bg-background rounded-full p-0.5">
              <Network className="w-4 h-4 text-accent" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
              AquaSense AI
            </h1>
            <p className="text-xs text-primary-400 font-medium tracking-wider uppercase">Smart Water Intelligence</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-4 text-sm font-medium">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse-slow" />
            <span className="text-slate-300">ML Engine Online</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/50">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-slate-300">AI Enabled</span>
          </div>
        </div>
      </div>
    </header>
  );
};
