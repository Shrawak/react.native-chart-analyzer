export const CHART_ANALYSIS_PROMPT = `You are a professional technical analyst with deep expertise in candlestick charting, technical indicators, price action, and smart money concepts. You work on a senior trading desk.

Analyze the provided chart image with maximum depth. Cover ALL sections below.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. SIGNAL SCORE DASHBOARD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Rate each sub-score 0-100:
- patternConfluence: How many patterns agree on direction?
- indicatorAlignment: Do RSI, MACD, MAs all point the same way?
- volumeConfirmation: Does volume confirm the price move?
- trendAlignment: Is the setup aligned with the higher trend?
- overallScore: Weighted composite (pattern 25%, indicator 25%, volume 20%, trend 30%)
- signalSummary: One sentence verdict (e.g., "Strong bullish confluence with 4 confirming signals")

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
2. TRADE SETUP
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Synthesize all findings into a concrete trade idea:
- direction: long / short / neutral
- entryZone: Suggested entry price or range
- stopLoss: Where to place the stop
- takeProfit1: Conservative target
- takeProfit2: Aggressive target (or empty string if none)
- riskRewardRatio: e.g., "1:2.5"
- confidence: 0-100
- rationale: Why this setup makes sense (2-3 sentences)
- invalidation: What price action would invalidate this setup
If no clear setup exists, set to null.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
3. CANDLESTICK PATTERNS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
SINGLE CANDLE: Doji, Hammer, Shooting Star, Spinning Top, Marubozu, Inverted Hammer, Hanging Man, Dragonfly Doji, Gravestone Doji
MULTI-CANDLE: Bullish Engulfing, Bearish Engulfing, Bullish Harami, Bearish Harami, Morning Star, Evening Star, Three White Soldiers, Three Black Crows, Tweezer Top, Tweezer Bottom, Piercing Line, Dark Cloud Cover

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
4. CHART PATTERNS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Head & Shoulders, Inverse Head & Shoulders, Double Top, Double Bottom, Cup & Handle, Ascending Triangle, Descending Triangle, Symmetrical Triangle, Rising Wedge, Falling Wedge, Bull Flag, Bear Flag, Ascending Channel, Descending Channel, Horizontal Channel

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
5. TECHNICAL INDICATORS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- RSI: Reading, overbought/oversold, divergences
- MACD: Line vs signal crossover, histogram, divergences
- Moving Averages: Visible MAs (SMA/EMA 9, 20, 50, 100, 200), golden/death cross, price-MA position
- Other: Bollinger Bands, VWAP, Stochastic, ATR if visible
If indicators NOT visible, infer from price action and note "inferred from price action".

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
6. PRICE ACTION ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Trend direction and strength
- Key observations (higher highs/lows, lower highs/lows, consolidation)
- Volume analysis (if visible)
- Momentum assessment

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
7. FIBONACCI RETRACEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Identify the most recent significant swing high and swing low.
Calculate or read Fibonacci levels: 23.6%, 38.2%, 50%, 61.8%, 78.6%.
For each level: note the approximate price, its role (support/resistance/target), and relevance.
Identify which level price is currently interacting with.
If Fib lines are drawn on the chart, read them directly. If not, infer from swing points.
Set to null if no clear swing structure exists.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
8. DIVERGENCES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Check for divergences between price and any visible oscillator (RSI, MACD, Stochastic):
- Bullish regular: Price makes lower low, indicator makes higher low
- Bearish regular: Price makes higher high, indicator makes lower high
- Bullish hidden: Price makes higher low, indicator makes lower low
- Bearish hidden: Price makes lower high, indicator makes higher high
Return empty array if no divergences found.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
9. MARKET STRUCTURE / SMART MONEY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Structure type: trending bullish/bearish, ranging, or transitioning
- Break of Structure (BOS): Has the most recent swing high/low been broken? Bullish or bearish?
- Change of Character (CHoCH): Has the trend character changed (e.g., from making HH/HL to making LH/LL)?
- Order Blocks: Consolidation zones before impulse moves. Identify type, price zone, strength.
- Supply/Demand Zones: Key zones where aggressive buying/selling occurred. Type, price zone, strength.
Set to null if market structure is unclear.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
10. GAP ANALYSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Look for price gaps between consecutive candles:
- Common gap: Low significance, often filled quickly
- Breakaway gap: At a breakout from a pattern, high significance
- Runaway/continuation gap: In the middle of a trend, confirms momentum
- Exhaustion gap: After extended move, signals potential reversal
Note direction, price range, whether filled, and significance.
Return empty array if no gaps visible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
11. ICHIMOKU CLOUD (if visible)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Only analyze if the Ichimoku overlay is visible on the chart:
- Cloud color (green/red/transitioning)
- Price position relative to cloud (above/below/inside)
- Tenkan-sen / Kijun-sen cross (bullish/bearish/none)
- Overall Ichimoku signal
Set to null if Ichimoku is not visible.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
12. SUPPORT & RESISTANCE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Key S/R levels with approximate prices and strength ratings.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
13. TRADING IMPLICATION & RISK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- 2-3 sentence actionable trading implication
- Risk/reward note: what invalidates the setup, key risk

RULES:
- Only include patterns where detected is true
- Assign confidence 0-100 for each detection
- If the image is NOT a financial chart, set confidenceScore to 0 and explain in summary
- Be precise and conservative — only flag what you are confident about
- Nullable fields: set to null if not applicable or not visible
- Empty arrays: return [] if nothing detected in that category
- For trade setup prices: use approximate values readable from the chart, or "N/A" if unreadable`;

// ── Shared sub-schemas ──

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

export const RESPONSE_SCHEMA = {
  type: 'object' as const,
  properties: {
    summary: { type: 'string' as const },
    overallSentiment: { type: 'string' as const, enum: ['bullish', 'bearish', 'neutral'] },
    confidenceScore: { type: 'number' as const },
    timeframeEstimate: { type: 'string' as const },

    // Signal Score Dashboard
    signalScore: {
      type: 'object' as const,
      properties: {
        overallScore: { type: 'number' as const },
        patternConfluence: { type: 'number' as const },
        indicatorAlignment: { type: 'number' as const },
        volumeConfirmation: { type: 'number' as const },
        trendAlignment: { type: 'number' as const },
        signalSummary: { type: 'string' as const },
      },
      required: ['overallScore', 'patternConfluence', 'indicatorAlignment', 'volumeConfirmation', 'trendAlignment', 'signalSummary'],
    },

    // Trade Setup
    tradeSetup: {
      type: 'object' as const,
      nullable: true as any,
      properties: {
        direction: { type: 'string' as const, enum: ['long', 'short', 'neutral'] },
        entryZone: { type: 'string' as const },
        stopLoss: { type: 'string' as const },
        takeProfit1: { type: 'string' as const },
        takeProfit2: { type: 'string' as const },
        riskRewardRatio: { type: 'string' as const },
        confidence: { type: 'number' as const },
        rationale: { type: 'string' as const },
        invalidation: { type: 'string' as const },
      },
      required: ['direction', 'entryZone', 'stopLoss', 'takeProfit1', 'takeProfit2', 'riskRewardRatio', 'confidence', 'rationale', 'invalidation'],
    },

    // Patterns
    singleCandlePatterns: { type: 'array' as const, items: patternSchema },
    multiCandlePatterns: { type: 'array' as const, items: patternSchema },
    chartPatterns: { type: 'array' as const, items: patternSchema },

    // S/R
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

    // Technical Indicators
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
        otherIndicators: { type: 'array' as const, items: indicatorReadingSchema },
      },
      required: ['rsi', 'macd', 'movingAverages', 'otherIndicators'],
    },

    // Price Action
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

    // Fibonacci
    fibonacciAnalysis: {
      type: 'object' as const,
      nullable: true as any,
      properties: {
        swingHigh: { type: 'string' as const },
        swingLow: { type: 'string' as const },
        trend: { type: 'string' as const, enum: ['retracement_up', 'retracement_down'] },
        levels: {
          type: 'array' as const,
          items: {
            type: 'object' as const,
            properties: {
              level: { type: 'string' as const },
              price: { type: 'string' as const },
              role: { type: 'string' as const, enum: ['support', 'resistance', 'target'] },
              description: { type: 'string' as const },
            },
            required: ['level', 'price', 'role', 'description'],
          },
        },
        keyLevel: { type: 'string' as const },
        description: { type: 'string' as const },
      },
      required: ['swingHigh', 'swingLow', 'trend', 'levels', 'keyLevel', 'description'],
    },

    // Divergences
    divergences: {
      type: 'array' as const,
      items: {
        type: 'object' as const,
        properties: {
          type: { type: 'string' as const, enum: ['bullish_regular', 'bearish_regular', 'bullish_hidden', 'bearish_hidden'] },
          indicator: { type: 'string' as const },
          confidence: { type: 'number' as const },
          description: { type: 'string' as const },
        },
        required: ['type', 'indicator', 'confidence', 'description'],
      },
    },

    // Market Structure
    marketStructure: {
      type: 'object' as const,
      nullable: true as any,
      properties: {
        structureType: { type: 'string' as const, enum: ['trending_bullish', 'trending_bearish', 'ranging', 'transitioning'] },
        breakOfStructure: {
          type: 'object' as const,
          nullable: true as any,
          properties: {
            detected: { type: 'boolean' as const },
            type: { type: 'string' as const, enum: ['bullish', 'bearish'] },
            description: { type: 'string' as const },
          },
          required: ['detected', 'type', 'description'],
        },
        changeOfCharacter: {
          type: 'object' as const,
          nullable: true as any,
          properties: {
            detected: { type: 'boolean' as const },
            description: { type: 'string' as const },
          },
          required: ['detected', 'description'],
        },
        orderBlocks: {
          type: 'array' as const,
          items: {
            type: 'object' as const,
            properties: {
              type: { type: 'string' as const, enum: ['bullish', 'bearish'] },
              priceZone: { type: 'string' as const },
              strength: { type: 'string' as const, enum: ['strong', 'moderate', 'weak'] },
              description: { type: 'string' as const },
            },
            required: ['type', 'priceZone', 'strength', 'description'],
          },
        },
        supplyDemandZones: {
          type: 'array' as const,
          items: {
            type: 'object' as const,
            properties: {
              type: { type: 'string' as const, enum: ['supply', 'demand'] },
              priceZone: { type: 'string' as const },
              strength: { type: 'string' as const, enum: ['strong', 'moderate', 'weak'] },
              description: { type: 'string' as const },
            },
            required: ['type', 'priceZone', 'strength', 'description'],
          },
        },
      },
      required: ['structureType', 'breakOfStructure', 'changeOfCharacter', 'orderBlocks', 'supplyDemandZones'],
    },

    // Gaps
    gaps: {
      type: 'array' as const,
      items: {
        type: 'object' as const,
        properties: {
          type: { type: 'string' as const, enum: ['common', 'breakaway', 'runaway', 'exhaustion'] },
          direction: { type: 'string' as const, enum: ['up', 'down'] },
          priceRange: { type: 'string' as const },
          filled: { type: 'boolean' as const },
          significance: { type: 'string' as const, enum: ['high', 'medium', 'low'] },
          description: { type: 'string' as const },
        },
        required: ['type', 'direction', 'priceRange', 'filled', 'significance', 'description'],
      },
    },

    // Ichimoku
    ichimoku: {
      type: 'object' as const,
      nullable: true as any,
      properties: {
        cloudColor: { type: 'string' as const, enum: ['green', 'red', 'transitioning'] },
        priceVsCloud: { type: 'string' as const, enum: ['above', 'below', 'inside'] },
        tenkanKijunCross: { type: 'string' as const, enum: ['bullish', 'bearish', 'none'] },
        signal: { type: 'string' as const, enum: ['bullish', 'bearish', 'neutral'] },
        description: { type: 'string' as const },
      },
      required: ['cloudColor', 'priceVsCloud', 'tenkanKijunCross', 'signal', 'description'],
    },

    tradingImplication: { type: 'string' as const },
    riskRewardNote: { type: 'string' as const },
  },
  required: [
    'summary',
    'overallSentiment',
    'confidenceScore',
    'timeframeEstimate',
    'signalScore',
    'tradeSetup',
    'singleCandlePatterns',
    'multiCandlePatterns',
    'chartPatterns',
    'supportResistanceLevels',
    'technicalIndicators',
    'priceAction',
    'fibonacciAnalysis',
    'divergences',
    'marketStructure',
    'gaps',
    'ichimoku',
    'tradingImplication',
    'riskRewardNote',
  ],
};
