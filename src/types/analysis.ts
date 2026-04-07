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

// ── New signal types ──

export interface FibonacciLevel {
  level: string;
  price: string;
  role: 'support' | 'resistance' | 'target';
  description: string;
}

export interface FibonacciAnalysis {
  swingHigh: string;
  swingLow: string;
  trend: 'retracement_up' | 'retracement_down';
  levels: FibonacciLevel[];
  keyLevel: string;
  description: string;
}

export interface Divergence {
  type: 'bullish_regular' | 'bearish_regular' | 'bullish_hidden' | 'bearish_hidden';
  indicator: string;
  confidence: number;
  description: string;
}

export interface TradeSetup {
  direction: 'long' | 'short' | 'neutral';
  entryZone: string;
  stopLoss: string;
  takeProfit1: string;
  takeProfit2: string;
  riskRewardRatio: string;
  confidence: number;
  rationale: string;
  invalidation: string;
}

export interface MarketStructureAnalysis {
  structureType: 'trending_bullish' | 'trending_bearish' | 'ranging' | 'transitioning';
  breakOfStructure: {
    detected: boolean;
    type: 'bullish' | 'bearish';
    description: string;
  } | null;
  changeOfCharacter: {
    detected: boolean;
    description: string;
  } | null;
  orderBlocks: Array<{
    type: 'bullish' | 'bearish';
    priceZone: string;
    strength: 'strong' | 'moderate' | 'weak';
    description: string;
  }>;
  supplyDemandZones: Array<{
    type: 'supply' | 'demand';
    priceZone: string;
    strength: 'strong' | 'moderate' | 'weak';
    description: string;
  }>;
}

export interface GapDetection {
  type: 'common' | 'breakaway' | 'runaway' | 'exhaustion';
  direction: 'up' | 'down';
  priceRange: string;
  filled: boolean;
  significance: 'high' | 'medium' | 'low';
  description: string;
}

export interface IchimokuReading {
  cloudColor: 'green' | 'red' | 'transitioning';
  priceVsCloud: 'above' | 'below' | 'inside';
  tenkanKijunCross: 'bullish' | 'bearish' | 'none';
  signal: 'bullish' | 'bearish' | 'neutral';
  description: string;
}

export interface SignalScoreDashboard {
  overallScore: number;
  patternConfluence: number;
  indicatorAlignment: number;
  volumeConfirmation: number;
  trendAlignment: number;
  signalSummary: string;
}

// ── Main result ──

export interface ChartAnalysisResult {
  summary: string;
  overallSentiment: 'bullish' | 'bearish' | 'neutral';
  confidenceScore: number;
  timeframeEstimate: string;
  signalScore: SignalScoreDashboard;
  tradeSetup: TradeSetup | null;
  singleCandlePatterns: PatternDetection[];
  multiCandlePatterns: PatternDetection[];
  chartPatterns: PatternDetection[];
  supportResistanceLevels: PriceLevel[];
  technicalIndicators: TechnicalIndicators;
  priceAction: PriceActionAnalysis;
  fibonacciAnalysis: FibonacciAnalysis | null;
  divergences: Divergence[];
  marketStructure: MarketStructureAnalysis | null;
  gaps: GapDetection[];
  ichimoku: IchimokuReading | null;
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
