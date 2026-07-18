export interface BrandContext {
  brandName: string;
  industry: string;
  coreValues: string;
  targetAudience: string;
}

export interface ColorItem {
  hex: string;
  name: string;
  type: string; // 'primary' | 'secondary' | 'accent' | 'background'
  psychology: string;
}

export interface ScoreDetail {
  score: number;
  justification: string;
}

export interface Scorecard {
  memorability: ScoreDetail;
  relevance: ScoreDetail;
  simplicity: ScoreDetail;
  adaptability: ScoreDetail;
}

export interface AnalysisReport {
  emotionalResponse: string;
  alignmentEvaluation: string;
  compositionAndBalance: string;
  typography: string;
  colorPaletteAnalysis: string;
  scalabilityAndVersatility: string;
  scores: Scorecard;
  suggestions: string[];
  extractedColors: ColorItem[];
}
