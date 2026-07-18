import { useState } from "react";
import { Layers, Smartphone, CreditCard, Monitor, Briefcase, Sparkles } from "lucide-react";

interface MockupPreviewsProps {
  logoUrl: string;
  brandName: string;
}

export default function MockupPreviews({ logoUrl, brandName }: MockupPreviewsProps) {
  const [activeTab, setActiveTab] = useState<"contrast" | "icon" | "business-card" | "billboard" | "merch">("contrast");

  const tabs = [
    { id: "contrast", label: "Contrast Test", icon: Layers },
    { id: "icon", label: "Smartphone Icon", icon: Smartphone },
    { id: "business-card", label: "Business Card", icon: CreditCard },
    { id: "billboard", label: "Urban Billboard", icon: Monitor },
    { id: "merch", label: "Merchandise", icon: Briefcase },
  ] as const;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-2xs overflow-hidden" id="mockup-previews-panel">
      {/* Panel Header */}
      <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="font-mono text-[9px] text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-sm font-bold tracking-wider uppercase">
            Scalability Simulation
          </span>
          <h3 className="font-display text-xl font-light text-slate-900 mt-2">
            Versatility & <span className="font-medium text-slate-950">Context Placements</span>
          </h3>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1 bg-slate-50 border border-slate-200 p-1 rounded">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xs transition-all cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Workspace */}
      <div className="p-8 bg-slate-50/50 flex justify-center items-center min-h-[350px]">
        {activeTab === "contrast" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
            {/* Light Theme contrast */}
            <div className="bg-white border border-slate-200 rounded p-8 flex flex-col items-center justify-center relative shadow-3xs min-h-[220px]">
              <span className="absolute top-3 left-3 font-mono text-[9px] uppercase text-slate-400 tracking-wider">
                100% White Background
              </span>
              <img
                src={logoUrl}
                alt={`${brandName} Logo on Light`}
                className="max-h-24 max-w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Dark Theme contrast */}
            <div className="bg-slate-950 rounded p-8 flex flex-col items-center justify-center relative min-h-[220px]">
              <span className="absolute top-3 left-3 font-mono text-[9px] uppercase text-slate-600 tracking-wider">
                Midnight Black Background
              </span>
              <img
                src={logoUrl}
                alt={`${brandName} Logo on Dark`}
                className="max-h-24 max-w-full object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-3 text-center font-mono text-[9px] text-slate-600">
                Is your mark legible without a container box?
              </span>
            </div>
          </div>
        )}

        {activeTab === "icon" && (
          <div className="flex flex-col items-center gap-6">
            <div className="relative w-64 h-120 bg-slate-950 rounded-[40px] border-8 border-slate-800 shadow-xl overflow-hidden flex flex-col">
              {/* Ear Speaker Speaker Hole */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20 flex justify-center items-center">
                <div className="w-12 h-1 bg-slate-900 rounded-full" />
              </div>

              {/* Status bar */}
              <div className="h-6 pt-1 px-6 flex justify-between items-center text-[10px] text-slate-500 font-mono z-10">
                <span>09:41</span>
                <div className="flex gap-1.5">
                  <span>5G</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Grid of icons on home screen */}
              <div className="p-6 grid grid-cols-4 gap-4 mt-6 z-10">
                {/* Simulated standard apps */}
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
                    💬
                  </div>
                  <span className="text-[9px] text-slate-400">Chats</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
                    🎵
                  </div>
                  <span className="text-[9px] text-slate-400">Music</span>
                </div>
                
                {/* YOUR APP ICON */}
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded bg-white border border-slate-200 p-1.5 flex items-center justify-center shadow-xs ring-1 ring-slate-700 animate-pulse">
                    <img
                      src={logoUrl}
                      alt="Favicon"
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-[9px] font-medium text-white truncate max-w-[50px]">
                    {brandName || "App"}
                  </span>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center text-[10px] font-bold text-white shadow-xs">
                    📷
                  </div>
                  <span className="text-[9px] text-slate-400">Camera</span>
                </div>
              </div>

              {/* Background Glow decorative element */}
              <div className="absolute inset-0 bg-radial from-slate-900/10 to-transparent pointer-events-none" />
              <div className="mt-auto p-4 flex justify-center pb-8">
                <div className="w-24 h-1 bg-white/20 rounded-full" />
              </div>
            </div>
            <p className="text-xs text-slate-500 font-mono text-center max-w-sm italic">
              Simulation at <span className="font-bold">40px × 40px</span>. Does the logo maintain geometric legibility?
            </p>
          </div>
        )}

        {activeTab === "business-card" && (
          <div className="w-full max-w-xl">
            <div className="aspect-[1.586/1] bg-white rounded border border-slate-200 shadow-sm p-8 flex flex-col justify-between relative overflow-hidden">
              {/* Minimal geometric card line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-slate-900" />
              
              {/* Logo Spot */}
              <div className="flex items-start justify-between">
                <div className="max-w-[150px]">
                  <img
                    src={logoUrl}
                    alt={`${brandName} Card`}
                    className="max-h-12 object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-right">
                  <h4 className="font-display font-medium text-slate-950 text-xs tracking-wider uppercase">
                    {brandName}
                  </h4>
                  <p className="text-[9px] font-mono text-slate-400 mt-0.5 uppercase tracking-widest font-bold">
                    Premium Identity
                  </p>
                </div>
              </div>

              {/* Personal details */}
              <div className="flex justify-between items-end">
                <div>
                  <h5 className="font-display font-medium text-xs text-slate-900">
                    Alexander Sterling
                  </h5>
                  <p className="text-[9px] font-mono text-slate-400 tracking-wider">
                    Creative Lead / Director
                  </p>
                </div>
                <div className="text-right font-mono text-[8px] text-slate-400 space-y-0.5">
                  <p>sterling@{brandName.toLowerCase().replace(/[^a-z0-9]/g, "") || "brand"}.com</p>
                  <p>+1 (555) 890-4812</p>
                  <p>Metropolis HQ • Floor 48</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 font-mono text-center mt-4 italic">
              Stationery mockups simulate fine detail and typography pairing.
            </p>
          </div>
        )}

        {activeTab === "billboard" && (
          <div className="w-full max-w-2xl flex flex-col items-center gap-4">
            {/* Billboard Mockup Frame */}
            <div className="w-full bg-slate-100 p-2 rounded shadow-xs border border-slate-200">
              <div className="bg-slate-950 p-12 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[220px]">
                {/* Slogan */}
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-[0.25em] font-bold mb-6">
                  THE FUTURE OF VALUE
                </span>
                
                {/* Big centered logo */}
                <div className="max-w-xs mb-8 flex items-center justify-center">
                  <img
                    src={logoUrl}
                    alt={`${brandName} Billboard`}
                    className="max-h-24 max-w-full object-contain brightness-0 invert"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Bottom line */}
                <div className="w-32 h-[1px] bg-slate-800" />
                <span className="text-[8px] font-mono text-slate-500 mt-2">
                  WWW.{brandName.toUpperCase().replace(/[^A-Z0-9]/g, "") || "BRAND"}.COM
                </span>

                {/* Structural elements on backing */}
                <div className="absolute inset-0 border border-slate-900 pointer-events-none" />
              </div>
            </div>
            {/* Billboard Poles */}
            <div className="flex gap-16 -mt-2">
              <div className="w-3 h-16 bg-slate-300 border-x border-slate-400" />
              <div className="w-3 h-16 bg-slate-300 border-x border-slate-400" />
            </div>
            <div className="w-48 h-2 bg-slate-400 rounded-full -mt-0.5" />
            <p className="text-xs text-slate-500 font-mono text-center italic">
              A high-impact, scale-up contrast check. Simple icons command attention.
            </p>
          </div>
        )}

        {activeTab === "merch" && (
          <div className="flex flex-col items-center gap-4 w-full max-w-md">
            {/* Minimal Book Mockup */}
            <div className="relative w-48 h-64 bg-slate-100 rounded-r border-l-[6px] border-slate-300 shadow-md flex flex-col items-center justify-center p-8 overflow-hidden">
              {/* Elegant bookmark tag */}
              <div className="absolute top-0 right-6 w-3 h-12 bg-slate-900" />
              
              <div className="w-full h-full border border-dashed border-slate-300/80 rounded flex flex-col justify-between p-4">
                <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest text-center">
                  Corporate Journal
                </span>
                
                <div className="my-auto flex justify-center">
                  <img
                    src={logoUrl}
                    alt={`${brandName} Notebook`}
                    className="max-h-16 max-w-full object-contain opacity-75 grayscale"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="text-center">
                  <span className="font-display font-medium text-[9px] text-slate-500 tracking-wider">
                    {brandName}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 font-mono text-center italic">
              Notebook or apparel stamp. Evaluates visual footprint when printed with single-ink or embossed.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
