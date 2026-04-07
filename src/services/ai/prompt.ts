export const CHART_ANALYSIS_PROMPT = `You are a professional technical analyst with deep expertise in candlestick charting, technical indicators, and price action analysis for stocks and crypto.

Analyze the provided chart image with the depth of a senior trading desk analyst. Cover ALL of the following areas:

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. CANDLESTICK PATTERNS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SINGLE CANDLE: Doji, Hammer, Shooting Star, Spinning Top, Marubozu, Inverted Hammer, Hanging Man, Dragonfly Doji, Gravestone Doji

MULTI-CANDLE: Bullish Engulfing, Bearish Engulfing, Bullish Harami, Bearish Harami, Morning Star, Evening Star, Three White Soldiers, Three Black Crows, Tweezer Top, Tweezer Bottom, Piercing Line, Dark Cloud Cover

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. CHART PATTERNS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Head & Shoulders, Inverse Head & Shoulders, Double Top, Double Bottom, Cup & Handle, Ascending Triangle, Descending Triangle, Symmetrical Triangle, Rising Wedge, Falling Wedge, Bull Flag, Bear Flag, Ascending Channel, Descending Channel, Horizontal Channel

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. TECHNICAL INDICATORS (if visible on chart)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- RSI: Estimate the RSI reading. Is it overbought (>70), oversold (<30), or neutral? Note any divergences.
- MACD: Identify MACD line vs signal line crossover, histogram direction, and divergences.
- Moving Averages: Identify any visible MAs (SMA/EMA 9, 20, 50, 100, 200). Note golden cross, death cross, or price-MA relationships.
- Other visible indicators: Bollinger Bands, VWAP, Stochastic, ATR, etc.

If indicators are NOT visible on the chart, infer what you can from price action alone and note that in the description.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. PRICE ACTION ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Current trend direction and strength
- Key price action observations (higher highs/lows, lower highs/lows, consolidation)
- Volume analysis (if volume bars visible): increasing/decreasing, volume-price confirmation
- Momentum assessment: accelerating, decelerating, or exhaustion signs

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. SUPPORT & RESISTANCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Identify key S/R levels with approximate price values (if readable). Rate strength.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. TRADING IMPLICATION & RISK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Overall sentiment with confidence
- A 2-3 sentence actionable trading implication
- A risk/reward note (what invalidates the setup, key risk)

RULES:
- Only include patterns where detected is true
- Assign confidence 0-100 for each detected pattern
- If the image is not a financial chart, set confidenceScore to 0 and explain in summary
- Be precise and conservative — only flag patterns you are confident about
- For indicators not visible on chart, set them to null
- If you can infer indicator readings from price structure, do so and note "inferred from price action" in description`;

const indicatorReadingSchema = {
  type: 'object' as const,
  properties: {
    name: { type: 'string' as const },
    value: { type: 'string' as const },
    signal: { type: 'string' as const, enum: ['bullish', 'bearish', 'neutral'] },
    description: { type: 'string' as const },
  },
  required: ['name', 'value', 'signal', 'description'],
};

const patternSchema = {
  type: 'object' as const,
  properties: {
    name: { type: 'string' as const },
    detected: { type: 'boolean' as const },
    confidence: { type: 'number' as const },
    sentiment: { type: 'string' as const, enum: ['bullish', 'bearish', 'neutral'] },
    description: { type: 'string' as const },
  },
  required: ['name', 'detected', 'confidence', 'sentiment', 'description'],
};

export const RESPONSE_SCHEMA = {
  type: 'object' as const,
  properties: {
    summary: { type: 'string' as const },
    overallSentiment: { type: 'string' as const, enum: ['bullish', 'bearish', 'neutral'] },
    confidenceScore: { type: 'number' as const },
    timeframeEstimate: { type: 'string' as const },
    singleCandlePatterns: {
      type: 'array' as const,
      items: patternSchema,
    },
    multiCandlePatterns: {
      type: 'array' as const,
      items: patternSchema,
    },
    chartPatterns: {
      type: 'array' as const,
      items: patternSchema,
    },
    supportResistanceLevels: {
      type: 'array' as const,
      items: {
        type: 'object' as const,
        properties: {
          type: { type: 'string' as const, enum: ['support', 'resistance'] },
          price: { type: 'string' as const },
          strength: { type: 'string' as const, enum: ['strong', 'moderate', 'weak'] },
          description: { type: 'string' as const },
        },
        required: ['type', 'price', 'strength', 'description'],
      },
    },
    technicalIndicators: {
      type: 'object' as const,
      properties: {
        rsi: {
          type: 'object' as const,
          nullable: true as any,
          properties: indicatorReadingSchema.properties,
          required: indicatorReadingSchema.required,
        },
        macd: {
          type: 'object' as const,
          nullable: true as any,
          properties: indicatorReadingSchema.properties,
          required: indicatorReadingSchema.required,
        },
        movingAverages: {
          type: 'array' as const,
          items: {
            type: 'object' as const,
            properties: {
              type: { type: 'string' as const },
              period: { type: 'number' as const },
              position: { type: 'string' as const, enum: ['above_price', 'below_price', 'crossing'] },
              signal: { type: 'string' as const, enum: ['bullish', 'bearish', 'neutral'] },
              description: { type: 'string' as const },
            },
            required: ['type', 'period', 'position', 'signal', 'description'],
          },
        },
        otherIndicators: {
          type: 'array' as const,
          items: indicatorReadingSchema,
        },
      },
      required: ['rsi', 'macd', 'movingAverages', 'otherIndicators'],
    },
    priceAction: {
      type: 'object' as const,
      properties: {
        trend: { type: 'string' as const, enum: ['uptrend', 'downtrend', 'sideways', 'reversal'] },
        trendStrength: { type: 'string' as const, enum: ['strong', 'moderate', 'weak'] },
        keyObservations: { type: 'array' as const, items: { type: 'string' as const } },
        volumeAnalysis: { type: 'string' as const },
        momentum: { type: 'string' as const },
      },
      required: ['trend', 'trendStrength', 'keyObservations', 'volumeAnalysis', 'momentum'],
    },
    tradingImplication: { type: 'string' as const },
    riskRewardNote: { type: 'string' as const },
  },
  required: [
    'summary',
    'overallSentiment',
    'confidenceScore',
    'timeframeEstimate',
    'singleCandlePatterns',
    'multiCandlePatterns',
    'chartPatterns',
    'supportResistanceLevels',
    'technicalIndicators',
    'priceAction',
    'tradingImplication',
    'riskRewardNote',
  ],
};
