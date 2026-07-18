import { useState, useEffect } from "react";
import { BrandContext, AnalysisReport } from "./types";
import BrandInputForm from "./components/BrandInputForm";
import ReportDashboard from "./components/ReportDashboard";
import { Sparkles, Compass, AlertCircle, RefreshCw, Layers } from "lucide-react";

const LOADING_STEPS = [
  "Analyzing visual geometry & weight...",
  "Inspecting typeface pairings & optical kerning...",
  "Evaluating color theory & contrast psychology...",
  "Simulating scalability from icon to billboard...",
  "Formulating strategic aesthetic recommendations...",
  "Assembling final design scorecard...",
];

export default function App() {
  const [brandContext, setBrandContext] = useState<BrandContext | null>(null);
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);

  // Cycle through elite loader steps
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setLoadingStepIndex(0);
      interval = setInterval(() => {
        setLoadingStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
      }, 2500);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLoading]);

  const handleAuditRequest = async (context: BrandContext, logoBase64: string) => {
    setIsLoading(true);
    setError(null);
    setBrandContext(context);
    setLogoUrl(logoBase64);

    try {
      const response = await fetch("/api/analyze-logo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...context,
          logoBase64,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "The server encountered an error parsing the visual identity.");
      }

      const reportData: AnalysisReport = await response.json();
      setReport(reportData);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred during analysis.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setReport(null);
    setBrandContext(null);
    setLogoUrl(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-slate-900 selection:text-white pb-16">
      
      {/* Top Brand Banner */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-slate-900 flex items-center justify-center text-white">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-medium text-sm tracking-widest text-slate-800 uppercase">
                AESTHETICA
              </span>
              <span className="font-mono text-[9px] text-slate-400 block tracking-wider -mt-0.5">
                IDENTITY STUDIO
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-sm uppercase tracking-wider">
              Strategic Director Suite
            </span>
          </div>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="max-w-6xl mx-auto px-6 pt-12">
        {error && (
          <div className="max-w-2xl mx-auto bg-red-50 border border-red-200 rounded-lg p-6 space-y-4 mb-8">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-red-950 font-display">
                  Audit Blocked
                </h3>
                <p className="text-xs text-red-700 mt-1 leading-relaxed">
                  {error}
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={handleReset}
                className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-semibold transition-colors cursor-pointer"
              >
                Reset & Try Again
              </button>
            </div>
          </div>
        )}

        {isLoading ? (
          /* Premium animated loader screen */
          <div className="max-w-md mx-auto py-16 text-center space-y-8" id="analysis-loader">
            <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
              {/* Spinning outer outline rings */}
              <div className="absolute inset-0 border-2 border-slate-200 rounded-full" />
              <div className="absolute inset-0 border-2 border-slate-900 border-t-transparent border-b-transparent rounded-full animate-spin" />
              
              {/* Dynamic pulsing interior */}
              <div className="w-12 h-12 bg-slate-900 rounded flex items-center justify-center text-white shadow-xs animate-pulse">
                <Layers className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-slate-400 animate-pulse block">
                Visual Deconstruction
              </span>
              <p className="font-display font-medium text-slate-800 text-lg">
                {LOADING_STEPS[loadingStepIndex]}
              </p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto italic">
                Our design engine is processing the logo file against your corporate target variables.
              </p>
            </div>
          </div>
        ) : report && logoUrl && brandContext ? (
          /* Dashboard report layout */
          <ReportDashboard
            report={report}
            logoUrl={logoUrl}
            brandContext={brandContext}
            onReset={handleReset}
          />
        ) : (
          /* Logo uploader input layout */
          <BrandInputForm onSubmit={handleAuditRequest} isLoading={isLoading} />
        )}
      </main>

      {/* Corporate studio footer */}
      <footer className="max-w-6xl mx-auto px-6 mt-20 border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-slate-400 font-mono">
        <p>© 2026 AESTHETICA Identity Studio. Licensed to Hellonsp.</p>
        <div className="flex gap-4">
          <span className="hover:text-slate-900 transition-colors">PRINCIPLES OF MINIMALISM</span>
          <span>&bull;</span>
          <span className="hover:text-slate-900 transition-colors">SWISS DESIGN MATRIX</span>
          <span>&bull;</span>
          <span className="hover:text-slate-900 transition-colors">GEOMETRIC PURITY</span>
        </div>
      </footer>

    </div>
  );
}
