export interface PatternDetection {
  name: string;
  detected: boolean;
  confidence: number;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  description: string;
}

export interface PriceLevel {
  type: 'support' | 'resistance';
  price: string;
  strength: 'strong' | 'moderate' | 'weak';
  description: string;
}

export interface IndicatorReading {
  name: string;
  value: string;
  signal: 'bullish' | 'bearish' | 'neutral';
  description: string;
}

export interface MovingAverageReading {
  type: string;
  period: number;
  position: 'above_price' | 'below_price' | 'crossing';
  signal: 'bullish' | 'bearish' | 'neutral';
  description: string;
}

export interface PriceActionAnalysis {
  trend: 'uptrend' | 'downtrend' | 'sideways' | 'reversal';
  trendStrength: 'strong' | 'moderate' | 'weak';
  keyObservations: string[];
  volumeAnalysis: string;
  momentum: string;
}

export interface TechnicalIndicators {
  rsi: IndicatorReading | null;
  macd: IndicatorReading | null;
  movingAverages: MovingAverageReading[];
  otherIndicators: IndicatorReading[];
}

export interface ChartAnalysisResult {
  summary: string;
  overallSentiment: 'bullish' | 'bearish' | 'neutral';
  confidenceScore: number;
  timeframeEstimate: string;
  singleCandlePatterns: PatternDetection[];
  multiCandlePatterns: PatternDetection[];
  chartPatterns: PatternDetection[];
  supportResistanceLevels: PriceLevel[];
  technicalIndicators: TechnicalIndicators;
  priceAction: PriceActionAnalysis;
  tradingImplication: string;
  riskRewardNote: string;
}

export interface HistoryEntry {
  id: string;
  timestamp: number;
  imageUri: string;
  result: ChartAnalysisResult;
  patternCount: number;
}
