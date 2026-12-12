import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultCard } from './components/ResultCard';
import { AnalyticsSection } from './components/AnalyticsSection';
import { Beaker, ActivitySquare, Droplets, RotateCcw, Play, RefreshCw, Info } from 'lucide-react';
import { analyzeWater } from './services/api';
import type { WaterQualityRequest, WaterQualityResponse } from './types';

const App: React.FC = () => {
  const [formData, setFormData] = useState<WaterQualityRequest>({
    ph: '' as unknown as number,
    tds: '' as unknown as number,
    turbidity: '' as unknown as number,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<WaterQualityResponse | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (formData.ph === '' as unknown as number) newErrors.ph = "pH is required";
    else if (formData.ph < 0 || formData.ph > 14) newErrors.ph = "pH must be between 0 and 14";
    
    if (formData.tds === '' as unknown as number) newErrors.tds = "TDS is required";
    else if (formData.tds < 0) newErrors.tds = "TDS must be >= 0";
    
    if (formData.turbidity === '' as unknown as number) newErrors.turbidity = "Turbidity is required";
    else if (formData.turbidity < 0) newErrors.turbidity = "Turbidity must be >= 0";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value === '' ? '' : Number(value)
    }));
    // Clear error on change
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const loadSampleData = () => {
    setFormData({
      ph: 7.2,
      tds: 280,
      turbidity: 2.1
    });
    setErrors({});
  };

  const handleReset = () => {
    setFormData({
      ph: '' as unknown as number,
      tds: '' as unknown as number,
      turbidity: '' as unknown as number,
    });
    setErrors({});
    setResult(null);
    setApiError(null);
  };

  const handleAnalyze = async () => {
    if (!validate()) return;
    
    setIsAnalyzing(true);
    setApiError(null);
    
    try {
      const res = await analyzeWater(formData);
      setResult(res);
    } catch (err: any) {
      setApiError(err.message || "An unexpected error occurred");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-semibold tracking-wide uppercase mb-2">
            <ActivitySquare className="w-4 h-4" />
            AI-Powered Water Potability Assessment
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Know Your Water.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent">Understand Your Water.</span>
          </h1>
          <p className="text-xl text-slate-400 font-light max-w-2xl mx-auto">
            Analyze pH, TDS and turbidity using machine learning and receive an intelligent explanation of the result.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
          {/* Left Column - Inputs */}
          <div className="xl:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Analyze Your Water</h2>
              <p className="text-slate-400 mb-6">Enter the measured water-quality parameters.</p>
            </div>

            <InputCard 
              label="pH Level" 
              description="Acidity / Alkalinity"
              icon={Beaker}
              name="ph"
              type="number"
              step="0.1"
              value={formData.ph}
              onChange={handleInputChange}
              error={errors.ph}
              placeholder="e.g. 7.2"
            />
            
            <InputCard 
              label="TDS" 
              description="Total Dissolved Solids"
              icon={ActivitySquare}
              unit="ppm"
              name="tds"
              type="number"
              value={formData.tds}
              onChange={handleInputChange}
              error={errors.tds}
              placeholder="e.g. 280"
            />
            
            <InputCard 
              label="Turbidity" 
              description="Water Cloudiness"
              icon={Droplets}
              unit="NTU"
              name="turbidity"
              type="number"
              step="0.1"
              value={formData.turbidity}
              onChange={handleInputChange}
              error={errors.turbidity}
              placeholder="e.g. 2.1"
            />

            <div className="pt-4 flex flex-col gap-4">
              <button 
                onClick={handleAnalyze} 
                disabled={isAnalyzing}
                className="btn-primary w-full flex items-center justify-center gap-2 text-lg h-14"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Analyse Water
                  </>
                )}
              </button>
              
              <div className="flex gap-4">
                <button 
                  onClick={loadSampleData} 
                  className="btn-secondary flex-1"
                  disabled={isAnalyzing}
                >
                  Try Sample Values
                </button>
                <button 
                  onClick={handleReset} 
                  className="bg-slate-800/50 hover:bg-slate-700/80 text-slate-300 px-6 py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                  disabled={isAnalyzing}
                >
                  <RotateCcw className="w-4 h-4" /> Reset
                </button>
              </div>
            </div>

            {apiError && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 mt-4">
                {apiError}
              </div>
            )}
          </div>

          {/* Right Column - Results */}
          <div className="xl:col-span-7">
            {result ? (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-white mb-6">Water Quality Result</h2>
                
                {/* Parameter Summary Mini Cards */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-center">
                    <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">pH</div>
                    <div className="text-white font-bold text-lg">{result.input.ph}</div>
                  </div>
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-center">
                    <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">TDS</div>
                    <div className="text-white font-bold text-lg">{result.input.tds} <span className="text-xs text-slate-400 font-normal">ppm</span></div>
                  </div>
                  <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-center">
                    <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Turbidity</div>
                    <div className="text-white font-bold text-lg">{result.input.turbidity} <span className="text-xs text-slate-400 font-normal">NTU</span></div>
                  </div>
                </div>

                <ResultCard result={result} isLoading={isAnalyzing} />
              </div>
            ) : (
              <div className="h-full min-h-[500px] glass-card flex flex-col items-center justify-center p-12 text-center border-dashed border-2 border-slate-700 bg-slate-800/20">
                <div className="w-24 h-24 mb-6 rounded-full bg-slate-800 flex items-center justify-center">
                  <ActivitySquare className="w-10 h-10 text-slate-500" />
                </div>
                <h3 className="text-2xl font-bold text-slate-300 mb-2">Ready for Analysis</h3>
                <p className="text-slate-500 max-w-sm">
                  Enter your water parameters on the left or use the sample values to begin the ML assessment.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Analytics Section */}
        <div className="mt-32">
          <AnalyticsSection />
        </div>

        {/* How it works */}
        <div className="mt-32 border-t border-slate-700/50 pt-16">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">How AquaSense AI Works</h2>
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 md:gap-4 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-slate-700 via-primary-500/50 to-slate-700 -z-10"></div>
            
            {[
              { num: '01', title: 'Water Parameters', desc: 'pH • TDS • Turbidity' },
              { num: '02', title: 'Data Preprocessing', desc: 'Scaling & Normalization' },
              { num: '03', title: 'ML Classification', desc: 'Random Forest Inference' },
              { num: '04', title: 'Prediction Result', desc: 'SAFE / UNSAFE' },
              { num: '05', title: 'AI Explanation', desc: 'Generative AI Insights' }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center max-w-[160px] bg-background px-4">
                <div className="w-16 h-16 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-xl font-bold text-primary-400 shadow-lg shadow-slate-900/50 mb-4 z-10">
                  {step.num}
                </div>
                <h4 className="text-white font-semibold mb-1">{step.title}</h4>
                <p className="text-xs text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Parameter Definitions */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
            <h4 className="text-primary-400 font-semibold mb-2">pH</h4>
            <p className="text-sm text-slate-400">Measures the acidity or alkalinity of water. Safe drinking water generally has a pH between 6.5 and 8.5.</p>
          </div>
          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
            <h4 className="text-primary-400 font-semibold mb-2">TDS</h4>
            <p className="text-sm text-slate-400">Total Dissolved Solids represents the concentration of dissolved substances. Lower values generally indicate better quality.</p>
          </div>
          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
            <h4 className="text-primary-400 font-semibold mb-2">Turbidity</h4>
            <p className="text-sm text-slate-400">Measures the cloudiness or clarity of water caused by suspended particles. Lower turbidity means clearer water.</p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-24 bg-blue-900/20 border border-blue-500/20 rounded-2xl p-6 flex items-start gap-4">
          <Info className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
          <p className="text-sm text-blue-200 leading-relaxed">
            <strong className="font-semibold text-white">Scientific Disclaimer:</strong> This system provides an ML-based water potability assessment for educational and research purposes using synthetic/demo data and does not replace certified laboratory testing or regulatory water-quality analysis. The AI explanation is generated dynamically and should not be used for life-critical decision making.
          </p>
        </div>
      </main>
    </div>
  );
};

export default App;
