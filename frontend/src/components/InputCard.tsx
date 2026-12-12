import React from 'react';
import type { InputHTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';

interface InputCardProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  description: string;
  icon: LucideIcon;
  unit?: string;
  error?: string;
}

export const InputCard: React.FC<InputCardProps> = ({ 
  label, 
  description, 
  icon: Icon, 
  unit, 
  error,
  ...props 
}) => {
  return (
    <div className={`glass-card p-6 ${error ? 'border-red-500/50 ring-1 ring-red-500/20' : ''}`}>
      <div className="flex items-start gap-4 mb-4">
        <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-primary-400 shadow-inner">
          <Icon className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">{label}</h3>
          <p className="text-sm text-slate-400">{description}</p>
        </div>
      </div>
      
      <div className="relative mt-2">
        <input 
          {...props}
          className={`glass-input text-2xl font-bold ${unit ? 'pr-16' : ''} ${error ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20' : ''}`}
        />
        {unit && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium pointer-events-none">
            {unit}
          </div>
        )}
      </div>
      {error && <p className="text-red-400 text-sm mt-2 font-medium">{error}</p>}
    </div>
  );
};
