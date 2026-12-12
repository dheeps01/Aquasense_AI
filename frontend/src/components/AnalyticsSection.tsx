import React, { useEffect, useState } from 'react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import type { ModelMetadata } from '../types';
import { getModelMetadata } from '../services/api';
import { Activity, ShieldCheck, PieChart } from 'lucide-react';

const demoData = [
  { sample: 'S1', ph: 6.8, tds: 310, turbidity: 2.5 },
  { sample: 'S2', ph: 7.1, tds: 275, turbidity: 1.9 },
  { sample: 'S3', ph: 7.3, tds: 290, turbidity: 2.1 },
  { sample: 'S4', ph: 7.0, tds: 260, turbidity: 1.7 },
  { sample: 'S5', ph: 7.4, tds: 300, turbidity: 2.0 },
];

// Normalize data for radar chart visualization
const radarData = [
  { parameter: 'pH', value: 72, fullMark: 100 }, // Normalized relative to safe range
  { parameter: 'TDS', value: 65, fullMark: 100 },
  { parameter: 'Turbidity', value: 45, fullMark: 100 },
];

export const AnalyticsSection: React.FC = () => {
  const [metadata, setMetadata] = useState<ModelMetadata | null>(null);

  useEffect(() => {
    getModelMetadata().then(setMetadata).catch(console.error);
  }, []);

  return (
    <div className="space-y-12">
      <div>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              <Activity className="w-8 h-8 text-primary-400" />
              Water Quality Analytics
            </h2>
            <p className="text-slate-400">Visual overview of sample water-quality parameters.</p>
          </div>
          <div className="mt-4 md:mt-0 bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700/50 inline-flex items-center">
            <span className="w-2 h-2 rounded-full bg-accent mr-2"></span>
            <span className="text-sm text-slate-300 font-medium">Demo / Sample Dataset</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold text-white mb-6">pH Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={demoData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="sample" stroke="#94a3b8" tick={{fill: '#94a3b8'}} />
                  <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} domain={[6, 8]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(51, 65, 85, 0.5)', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#38bdf8' }}
                  />
                  <Line type="monotone" dataKey="ph" stroke="#0ea5e9" strokeWidth={3} dot={{r: 4, fill: '#0ea5e9'}} activeDot={{r: 6}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold text-white mb-6">TDS Levels (ppm)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={demoData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="sample" stroke="#94a3b8" tick={{fill: '#94a3b8'}} />
                  <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(51, 65, 85, 0.5)', borderRadius: '8px', color: '#fff' }}
                    cursor={{fill: 'rgba(51, 65, 85, 0.2)'}}
                  />
                  <Bar dataKey="tds" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Turbidity Trend (NTU)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={demoData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="sample" stroke="#94a3b8" tick={{fill: '#94a3b8'}} />
                  <YAxis stroke="#94a3b8" tick={{fill: '#94a3b8'}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(51, 65, 85, 0.5)', borderRadius: '8px', color: '#fff' }}
                  />
                  <Line type="stepAfter" dataKey="turbidity" stroke="#00f6ff" strokeWidth={3} dot={{r: 4, fill: '#00f6ff'}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Normalized Parameter Overview</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="parameter" tick={{ fill: '#94a3b8', fontSize: 14 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Parameters" dataKey="value" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.4} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(51, 65, 85, 0.5)', borderRadius: '8px' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {metadata && (
        <div className="mt-16 border-t border-slate-700/50 pt-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-green-400" />
              Model Performance
            </h2>
            <p className="text-slate-400">Actual test-set metrics from the trained {metadata.model_name}.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card p-6 text-center">
              <div className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">Accuracy</div>
              <div className="text-3xl font-bold text-white">{(metadata.metrics.accuracy * 100).toFixed(1)}%</div>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">Precision</div>
              <div className="text-3xl font-bold text-primary-400">{(metadata.metrics.precision * 100).toFixed(1)}%</div>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">Recall</div>
              <div className="text-3xl font-bold text-primary-400">{(metadata.metrics.recall * 100).toFixed(1)}%</div>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wider">F1 Score</div>
              <div className="text-3xl font-bold text-accent">{(metadata.metrics.f1_score * 100).toFixed(1)}%</div>
            </div>
          </div>
          
          <div className="mt-8 glass-card p-8">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <PieChart className="w-5 h-5 text-primary-400" />
              About the ML Model
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-8">
              <div>
                <div className="text-sm text-slate-400 mb-1">Model Architecture</div>
                <div className="text-lg font-medium text-slate-200">{metadata.model_name}</div>
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Learning Type</div>
                <div className="text-lg font-medium text-slate-200">Supervised Learning</div>
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Task</div>
                <div className="text-lg font-medium text-slate-200">{metadata.task}</div>
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Features</div>
                <div className="text-lg font-medium text-slate-200">{metadata.features.join(', ').toUpperCase()}</div>
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Output Classes</div>
                <div className="text-lg font-medium text-slate-200 flex items-center gap-2">
                  <span className="text-green-400">SAFE</span> / <span className="text-red-400">UNSAFE</span>
                </div>
              </div>
              <div>
                <div className="text-sm text-slate-400 mb-1">Framework</div>
                <div className="text-lg font-medium text-slate-200">Scikit-learn</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
