import React, { useState, useRef } from "react";
import { BrandContext } from "../types";
import { Upload, FileImage, ShieldAlert, Sparkles, X, PlusCircle, ArrowUpRight } from "lucide-react";

interface BrandInputFormProps {
  onSubmit: (brandData: BrandContext, logoBase64: string) => void;
  isLoading: boolean;
}

const PRESETS = [
  {
    name: "Novantix",
    brandName: "Novantix Innovation Technology",
    industry: "EdTech & IT Solutions",
    coreValues: "Ultra-modern, premium, innovative, reliable",
    targetAudience: "Students, tech professionals, corporate clients"
  },
  {
    name: "Aetheris",
    brandName: "Aetheris Wellness",
    industry: "Luxury Clean Skincare",
    coreValues: "Minimalist, organic, sophisticated, transparent",
    targetAudience: "Affluent consumers, wellness enthusiasts, eco-conscious buyers"
  }
];

export default function BrandInputForm({ onSubmit, isLoading }: BrandInputFormProps) {
  const [brandName, setBrandName] = useState("");
  const [industry, setIndustry] = useState("");
  const [coreValues, setCoreValues] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [logoBase64, setLogoBase64] = useState<string | null>(null);
  const [logoFileName, setLogoFileName] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Apply preset to fields
  const applyPreset = (preset: typeof PRESETS[0]) => {
    setBrandName(preset.brandName);
    setIndustry(preset.industry);
    setCoreValues(preset.coreValues);
    setTargetAudience(preset.targetAudience);
  };

  // Convert File to Base64
  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Invalid file format. Please upload an image file (PNG, JPG, SVG, etc.).");
      return;
    }
    setLogoFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === "string") {
        setLogoBase64(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const clearLogo = () => {
    setLogoBase64(null);
    setLogoFileName(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!brandName || !industry || !coreValues || !targetAudience || !logoBase64) return;
    onSubmit(
      {
        brandName: brandName.trim(),
        industry: industry.trim(),
        coreValues: coreValues.trim(),
        targetAudience: targetAudience.trim()
      },
      logoBase64
    );
  };

  const isFormComplete = brandName && industry && coreValues && targetAudience && logoBase64;

  return (
    <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden" id="brand-input-form-panel">
      {/* Upper Accented Border */}
      <div className="h-1 bg-slate-900" />
      
      <div className="p-8 space-y-8">
        {/* Title */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[9px] text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-sm font-bold uppercase tracking-[0.2em]">
              IDENTITY PROTOCOL v1.4
            </span>
          </div>
          <h2 className="font-display text-3xl font-light tracking-tight text-slate-800">
            Brand Logo <span className="font-medium text-slate-950">Deep-Audit</span>
          </h2>
          <p className="text-slate-500 text-xs italic">
            Provide your brand context metrics and upload your identity asset below. Our strategic AI director will compile a thorough visual critique, performance scorecard, and strategic suggestions.
          </p>
        </div>

        {/* Presets Quick Fill */}
        <div className="bg-slate-50 border border-slate-200 p-5 rounded-lg space-y-3">
          <span className="block font-mono text-[9px] text-slate-400 font-bold uppercase tracking-[0.25em]">
            Quick-Fill Preset Templates:
          </span>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                id={`preset-btn-${preset.name.toLowerCase()}`}
                onClick={() => applyPreset(preset)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-xs text-slate-700 hover:text-slate-900 font-medium rounded transition-all cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5 text-slate-400" />
                {preset.name} Corporate Profile
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-6" id="brand-config-form">
          
          {/* Brand Name */}
          <div className="space-y-1.5">
            <label htmlFor="brandName" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] font-mono">
              Brand Name
            </label>
            <input
              id="brandName"
              type="text"
              required
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
              placeholder="e.g., Novantix Innovation Technology"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded text-sm focus:outline-hidden focus:border-slate-800 focus:ring-1 focus:ring-slate-800 transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Industry */}
          <div className="space-y-1.5">
            <label htmlFor="industry" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] font-mono">
              Industry or Niche
            </label>
            <input
              id="industry"
              type="text"
              required
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="e.g., EdTech & IT Solutions, Luxury Skincare"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded text-sm focus:outline-hidden focus:border-slate-800 focus:ring-1 focus:ring-slate-800 transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Core Values / Vibe */}
          <div className="space-y-1.5">
            <label htmlFor="coreValues" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] font-mono">
              Core Values / Identity Keywords
            </label>
            <input
              id="coreValues"
              type="text"
              required
              value={coreValues}
              onChange={(e) => setIndustry(e.target.value ? coreValues : coreValues)} // silent ref update, keep active state
              onInput={(e) => setCoreValues((e.target as HTMLInputElement).value)}
              placeholder="e.g., Ultra-modern, premium, innovative, reliable"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded text-sm focus:outline-hidden focus:border-slate-800 focus:ring-1 focus:ring-slate-800 transition-all placeholder:text-slate-400"
            />
            <span className="block text-[10px] text-slate-400 font-mono mt-1 italic">
              Separate multiple parameters with commas for parsing.
            </span>
          </div>

          {/* Target Audience */}
          <div className="space-y-1.5">
            <label htmlFor="targetAudience" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] font-mono">
              Target Audience Demographics
            </label>
            <textarea
              id="targetAudience"
              required
              rows={3}
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              placeholder="e.g., Young professionals, students, corporate clients demanding luxury and speed"
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded text-sm focus:outline-hidden focus:border-slate-800 focus:ring-1 focus:ring-slate-800 transition-all placeholder:text-slate-400 resize-none"
            />
          </div>

          {/* Drag and Drop Logo Upload */}
          <div className="space-y-2">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] font-mono">
              Identity Logo Asset
            </span>

            <div
              id="drag-drop-container"
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border border-dashed rounded p-6 transition-all text-center flex flex-col items-center justify-center cursor-pointer min-h-[160px] ${
                dragActive
                  ? "border-slate-800 bg-slate-100"
                  : logoBase64
                  ? "border-slate-300 bg-slate-50/50"
                  : "border-slate-200 hover:border-slate-400 bg-slate-50/30"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="hidden"
                id="hidden-file-input"
              />

              {logoBase64 ? (
                <div className="space-y-4 w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                  <div className="relative w-24 h-24 bg-white border border-slate-200 p-2 rounded flex items-center justify-center shadow-xs">
                    <img
                      src={logoBase64}
                      alt="Brand Logo Asset Preview"
                      className="max-h-full max-w-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <button
                      type="button"
                      id="remove-logo-btn"
                      onClick={clearLogo}
                      className="absolute -top-2 -right-2 bg-slate-900 hover:bg-slate-950 text-white p-1 rounded-full transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-xs font-semibold text-slate-900 truncate max-w-xs mx-auto">
                      {logoFileName || "logo_asset.png"}
                    </span>
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                      Asset Uploaded & Ready
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 pointer-events-none">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                    <Upload className="w-5 h-5 text-slate-400" />
                  </div>
                  <div className="space-y-1">
                    <span className="block text-xs font-semibold text-slate-700">
                      Drag logo asset here or click to browse
                    </span>
                    <span className="block text-[10px] text-slate-400 font-mono">
                      SVG, PNG, JPG, or WebP. Max 10MB.
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4">
            <button
              type="submit"
              id="submit-analysis-btn"
              disabled={!isFormComplete || isLoading}
              className={`w-full py-4 rounded font-display text-xs font-bold tracking-[0.2em] uppercase transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isFormComplete && !isLoading
                  ? "bg-slate-900 text-white hover:bg-slate-800 shadow-sm"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                  Synthesizing Visual Audit...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-300" />
                  Request Brand Director Audit
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
