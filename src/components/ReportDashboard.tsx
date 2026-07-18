import { useState } from "react";
import { AnalysisReport, BrandContext } from "../types";
import MockupPreviews from "./MockupPreviews";
import { Copy, Check, Star, ShieldAlert, Sparkles, BookOpen, Layers, Type as FontIcon, Palette, MoveUpRight, ArrowLeft } from "lucide-react";

interface ReportDashboardProps {
  report: AnalysisReport;
  logoUrl: string;
  brandContext: BrandContext;
  onReset: () => void;
}

export default function ReportDashboard({ report, logoUrl, brandContext, onReset }: ReportDashboardProps) {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  const copyToClipboard = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedColor(hex);
    setTimeout(() => setCopiedColor(null), 1500);
  };

  // Calculate overall brand index
  const overallIndex = (
    (report.scores.memorability.score +
      report.scores.relevance.score +
      report.scores.simplicity.score +
      report.scores.adaptability.score) /
    4
  ).toFixed(1);

  // Determine standard feedback levels based on score
  const getIndexStatus = (score: number) => {
    if (score >= 9) return { text: "Signature Identity", color: "text-slate-800 bg-slate-100 border-slate-300" };
    if (score >= 7.5) return { text: "Premium Standard", color: "text-slate-700 bg-slate-100 border-slate-200" };
    if (score >= 5.5) return { text: "Conventional Structure", color: "text-slate-600 bg-slate-50 border-slate-200" };
    return { text: "High Risk / Over-complicated", color: "text-slate-500 bg-slate-100 border-slate-200" };
  };

  const status = getIndexStatus(parseFloat(overallIndex));

  return (
    <div className="max-w-6xl mx-auto space-y-10 py-6 animate-fade-in" id="brand-report-dashboard">
      
      {/* Header and Branding Context */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-slate-200 pb-8">
        <div className="space-y-1.5">
          <button
            onClick={onReset}
            className="group flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-900 font-mono transition-colors mb-4 cursor-pointer"
            id="back-to-input-btn"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
            Analyze another logo
          </button>
          
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-4xl font-light tracking-tight text-slate-800">
              Visual <span className="font-medium text-slate-950">Audit Report</span>
            </h1>
            <span className="font-mono text-[9px] text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-sm uppercase tracking-wider font-bold">
              Corporate ID Verification
            </span>
          </div>
          <p className="text-slate-500 text-xs italic">
            A comprehensive, strategic evaluation of the brand identity for <span className="font-semibold text-slate-900">{brandContext.brandName}</span>.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="px-4 py-2 border border-slate-200 hover:border-slate-800 rounded text-xs font-semibold text-slate-600 hover:text-slate-950 transition-all shadow-2xs cursor-pointer"
          id="print-report-btn"
        >
          Print / Save PDF
        </button>
      </div>

      {/* Brand Context Box & Visual Identity Index Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Brand Context Information Card */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">
              Context & Parameters
            </h3>
            <div className="grid grid-cols-2 gap-y-4 gap-x-6 text-xs">
              <div>
                <span className="block text-[9px] font-bold text-slate-400 font-mono uppercase tracking-wider">Brand Name</span>
                <span className="font-medium text-slate-900 block mt-0.5">{brandContext.brandName}</span>
              </div>
              <div>
                <span className="block text-[9px] font-bold text-slate-400 font-mono uppercase tracking-wider">Industry</span>
                <span className="font-medium text-slate-900 block mt-0.5">{brandContext.industry}</span>
              </div>
              <div className="col-span-2">
                <span className="block text-[9px] font-bold text-slate-400 font-mono uppercase tracking-wider">Core Values / Vibe</span>
                <span className="font-medium text-slate-800 block mt-0.5 text-[10px]">
                  {brandContext.coreValues.split(",").map((val, idx) => (
                    <span key={idx} className="inline-block bg-slate-50 border border-slate-200 rounded px-2 py-0.5 mr-1.5 mt-1 font-mono text-slate-600">
                      {val.trim()}
                    </span>
                  ))}
                </span>
              </div>
              <div className="col-span-2">
                <span className="block text-[9px] font-bold text-slate-400 font-mono uppercase tracking-wider">Target Audience</span>
                <span className="font-medium text-slate-700 block mt-0.5 leading-relaxed">{brandContext.targetAudience}</span>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-100 mt-6 pt-4 flex items-center gap-4">
            <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest font-bold">Input Artifact:</span>
            <div className="w-10 h-10 bg-white border border-slate-200 rounded p-1 flex items-center justify-center shadow-3xs">
              <img src={logoUrl} alt="Logo thumbnail" className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>

        {/* Overall Visual Identity Score Circle */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center shadow-2xs relative overflow-hidden">
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-3 z-10">
            Overall Brand Index
          </span>
          <div className="relative flex items-center justify-center w-28 h-28 bg-slate-50 rounded-full border border-slate-200 shadow-inner mb-4 z-10">
            <div className="flex flex-col items-center">
              <span className="font-display text-4xl font-light italic text-slate-900 tracking-tighter">
                {overallIndex}
              </span>
              <span className="text-[9px] text-slate-400 font-mono uppercase tracking-widest mt-0.5">out of 10</span>
            </div>
          </div>
          <div className={`px-3 py-1 rounded border text-[10px] font-mono font-medium z-10 ${status.color}`}>
            {status.text}
          </div>
        </div>
      </div>

      {/* Brand Scorecard Breakdown */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs" id="brand-scorecard">
        <div className="flex items-center gap-2 mb-6">
          <Star className="w-4 h-4 text-slate-800" />
          <h2 className="font-display text-lg font-medium text-slate-900">
            Structural Audit Scorecard
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(report.scores).map(([key, data]) => {
            const label = key.charAt(0).toUpperCase() + key.slice(1);
            return (
              <div key={key} className="border border-slate-200 bg-slate-50/50 p-5 rounded-lg transition-all flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-display font-medium text-slate-800 text-sm">{label}</span>
                    <span className="font-mono text-sm font-light italic text-slate-900 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-3xs">
                      {data.score < 10 ? `0${data.score}` : data.score}<span className="text-[10px] opacity-40">/10</span>
                    </span>
                  </div>
                  {/* Segmented meter - Simple Slate minimalist bars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-xs ${
                          i < data.score
                            ? "bg-slate-800"
                            : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed italic">
                    {data.justification}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Audit Critiques (First Impression, Typography, Composition, Color, Scalability) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* FIRST IMPRESSION & PSYCHOLOGY */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs flex flex-col justify-between" id="critique-psychology">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-mono text-[9px] text-slate-400 uppercase tracking-[0.2em] font-bold">Critique Segment 01</span>
                <h3 className="font-display font-medium text-slate-900 text-base">First Impression & Psychology</h3>
              </div>
            </div>

            <div className="space-y-4 text-xs leading-relaxed">
              <div>
                <h4 className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Emotional Resonance</h4>
                <p className="text-slate-600">{report.emotionalResponse}</p>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <h4 className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Strategic Alignment</h4>
                <p className="text-slate-600">{report.alignmentEvaluation}</p>
              </div>
            </div>
          </div>
        </div>

        {/* CORE DESIGN - COMPOSITION & BALANCE */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs flex flex-col justify-between" id="critique-composition">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-mono text-[9px] text-slate-400 uppercase tracking-[0.2em] font-bold">Critique Segment 02</span>
                <h3 className="font-display font-medium text-slate-900 text-base">Composition & Balance</h3>
              </div>
            </div>

            <div className="space-y-4 text-xs leading-relaxed">
              <div>
                <h4 className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Visual Weight & Geometry</h4>
                <p className="text-slate-600">{report.compositionAndBalance}</p>
              </div>
              <div className="border-t border-slate-100 pt-3">
                <h4 className="font-mono text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">Scalability & Context Behavior</h4>
                <p className="text-slate-600">{report.scalabilityAndVersatility}</p>
              </div>
            </div>
          </div>
        </div>

        {/* CORE DESIGN - TYPOGRAPHY */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs flex flex-col justify-between" id="critique-typography">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600">
                <FontIcon className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-mono text-[9px] text-slate-400 uppercase tracking-[0.2em] font-bold">Critique Segment 03</span>
                <h3 className="font-display font-medium text-slate-900 text-base">Typography Pairing</h3>
              </div>
            </div>

            <div className="text-xs leading-relaxed">
              <p className="text-slate-600">{report.typography}</p>
            </div>
          </div>
        </div>

        {/* CORE DESIGN - COLOR PALETTE ANALYSIS */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs flex flex-col justify-between" id="critique-color">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600">
                <Palette className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-mono text-[9px] text-slate-400 uppercase tracking-[0.2em] font-bold">Critique Segment 04</span>
                <h3 className="font-display font-medium text-slate-900 text-base">Color Theory & Contrast</h3>
              </div>
            </div>

            <div className="text-xs leading-relaxed">
              <p className="text-slate-600">{report.colorPaletteAnalysis}</p>
            </div>
          </div>
        </div>

      </div>

      {/* Dynamic Placements Simulation (using MockupPreviews) */}
      <MockupPreviews logoUrl={logoUrl} brandName={brandContext.brandName} />

      {/* Color Extraction and Interactive Swatches */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs" id="extracted-colors-panel">
        <div className="flex items-center gap-2 mb-2">
          <Palette className="w-4 h-4 text-slate-800" />
          <h2 className="font-display text-lg font-medium text-slate-900">
            Extracted Identity Swatches
          </h2>
        </div>
        <p className="text-slate-500 text-xs mb-6 max-w-xl italic">
          The core corporate palette identified within your logo mark. Click any swatch box to copy the hex value.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {report.extractedColors.map((color, idx) => (
            <div key={idx} className="border border-slate-200 rounded-lg overflow-hidden shadow-3xs group hover:border-slate-300 transition-all">
              {/* Color Box representation */}
              <div
                style={{ backgroundColor: color.hex }}
                onClick={() => copyToClipboard(color.hex)}
                className="h-28 w-full cursor-pointer relative flex items-center justify-center select-none"
              >
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 bg-white/95 px-3 py-1.5 rounded-sm text-[9px] font-mono text-slate-900 font-bold flex items-center gap-1.5 shadow-xs transition-all scale-95 group-hover:scale-100">
                    {copiedColor === color.hex ? (
                      <>
                        <Check className="w-3 h-3 text-slate-900" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-slate-600" />
                        Copy HEX
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              {/* Details */}
              <div className="p-4 bg-slate-50/50">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-display font-semibold text-slate-900 text-xs">{color.name}</h4>
                    <span className="inline-block px-2 py-0.5 mt-1 rounded-sm text-[8px] font-mono uppercase bg-white border border-slate-200 text-slate-500">
                      {color.type}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-semibold text-slate-800">{color.hex}</span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mt-3 border-t border-slate-100/50 pt-2.5">
                  {color.psychology}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STRATEGIC SUGGESTIONS & TWEAKS - Structured, elegant slate-900 container matching design guidelines */}
      <div className="bg-slate-900 text-white rounded-xl p-8 relative overflow-hidden shadow-md" id="strategic-suggestions">
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-slate-400" />
            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Actionable Brand Strategy
            </span>
          </div>
          
          <h2 className="font-display text-3xl font-light text-white tracking-tight">
            Strategic <span className="font-medium text-slate-100">Optimization Matrix</span>
          </h2>
          <p className="text-slate-400 text-xs leading-relaxed italic">
            These precise visual and structural guidelines are computed by analyzing your logo's layout geometry against your corporate vibe targets.
          </p>

          <div className="space-y-4 pt-4">
            {report.suggestions.map((suggestion, idx) => (
              <div key={idx} className="flex gap-4 items-start border-l-2 border-slate-700 pl-4 py-1">
                <div className="flex items-center justify-center bg-slate-800 text-slate-300 font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                  REC 0{idx + 1}
                </div>
                <div>
                  <p className="text-xs text-slate-200 leading-relaxed font-medium italic">
                    {suggestion}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Return footer */}
      <div className="flex justify-center pt-4">
        <button
          onClick={onReset}
          className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer shadow-xs"
        >
          Analyze Another Identity Asset
        </button>
      </div>

    </div>
  );
}
