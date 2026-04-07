import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { PatternSection } from './PatternSection';
import { ConfidenceMeter } from './ConfidenceMeter';
import { SectionHeader } from './SectionHeader';
import { IndicatorCard } from './IndicatorCard';
import { MovingAverageRow } from './MovingAverageRow';
import { PriceActionCard } from './PriceActionCard';
import { SupportResistanceRow } from './SupportResistanceRow';
import { SignalScoreCard } from './SignalScoreCard';
import { TradeSetupCard } from './TradeSetupCard';
import { FibonacciCard } from './FibonacciCard';
import { DivergenceCard } from './DivergenceCard';
import { MarketStructureCard } from './MarketStructureCard';
import { GapCard } from './GapCard';
import { IchimokuCard } from './IchimokuCard';
import { ChartAnalysisResult } from '@/types/analysis';
import { getSentimentColor, getSentimentBgColor } from '@/utils/formatters';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  result: ChartAnalysisResult;
}

export function ReportCard({ result }: Props) {
  const { colors } = useTheme();
  const sentimentColor = getSentimentColor(result.overallSentiment, colors);
  const sentimentBg = getSentimentBgColor(result.overallSentiment, colors);
  const sentimentIcon =
    result.overallSentiment === 'bullish'
      ? 'trending-up'
      : result.overallSentiment === 'bearish'
        ? 'trending-down'
        : 'remove';

  const { technicalIndicators: ti, priceAction } = result;
  const hasIndicators =
    ti?.rsi || ti?.macd || (ti?.movingAverages?.length ?? 0) > 0 || (ti?.otherIndicators?.length ?? 0) > 0;

  return (
    <View style={styles.container}>
      {/* ═══════════════════════════════════════
          SENTIMENT BANNER
         ═══════════════════════════════════════ */}
      <View style={[styles.banner, { backgroundColor: sentimentBg, borderColor: colors.border }]}>
        <View style={styles.sentimentRow}>
          <View style={[styles.sentimentIconBox, { backgroundColor: sentimentColor + '22' }]}>
            <Ionicons name={sentimentIcon as any} size={28} color={sentimentColor} />
          </View>
          <View style={styles.sentimentTextBlock}>
            <ThemedText variant="caption" style={[styles.sentimentLabel, { color: colors.textSecondary }]}>
              Overall Sentiment
            </ThemedText>
            <ThemedText variant="title" style={{ color: sentimentColor, textTransform: 'uppercase' }}>
              {result.overallSentiment}
            </ThemedText>
          </View>
        </View>
        <View style={[styles.timeframeBadge, { backgroundColor: colors.background }]}>
          <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
          <ThemedText variant="body" style={{ color: colors.text, fontWeight: '500', flex: 1 }}>
            {result.timeframeEstimate}
          </ThemedText>
        </View>
        <ConfidenceMeter score={result.confidenceScore} />
      </View>

      {/* ═══════════════════════════════════════
          SIGNAL SCORE DASHBOARD
         ═══════════════════════════════════════ */}
      {result.signalScore && (
        <View>
          <SectionHeader icon="radio" title="Signal Strength" subtitle="Composite analysis score" />
          <SignalScoreCard score={result.signalScore} />
        </View>
      )}

      {/* ═══════════════════════════════════════
          TRADE SETUP
         ═══════════════════════════════════════ */}
      {result.tradeSetup && (
        <View>
          <SectionHeader icon="navigate" title="Trade Setup" subtitle="Entry, stop loss & targets" />
          <TradeSetupCard setup={result.tradeSetup} />
        </View>
      )}

      {/* ═══════════════════════════════════════
          SUMMARY
         ═══════════════════════════════════════ */}
      <View style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
        <SectionHeader icon="document-text" title="Summary" />
        <ThemedText variant="body" style={{ lineHeight: 24, color: colors.textSecondary }}>
          {result.summary}
        </ThemedText>
      </View>

      {/* ═══════════════════════════════════════
          PRICE ACTION
         ═══════════════════════════════════════ */}
      {priceAction && (
        <View>
          <SectionHeader icon="pulse" title="Price Action" subtitle="Trend, volume & momentum" />
          <PriceActionCard priceAction={priceAction} />
        </View>
      )}

      {/* ═══════════════════════════════════════
          TECHNICAL INDICATORS
         ═══════════════════════════════════════ */}
      {hasIndicators && (
        <View style={{ gap: spacing.sm }}>
          <SectionHeader icon="analytics" title="Technical Indicators" subtitle="RSI, MACD & moving averages" />
          {ti.rsi && <IndicatorCard indicator={ti.rsi} />}
          {ti.macd && <IndicatorCard indicator={ti.macd} />}
          {ti.movingAverages?.length > 0 && (
            <View style={styles.subSection}>
              <ThemedText variant="caption" style={styles.subLabel}>Moving Averages</ThemedText>
              {ti.movingAverages.map((ma, i) => (
                <MovingAverageRow key={i} ma={ma} />
              ))}
            </View>
          )}
          {ti.otherIndicators?.length > 0 && (
            <View style={styles.subSection}>
              {ti.otherIndicators.map((ind, i) => (
                <IndicatorCard key={i} indicator={ind} />
              ))}
            </View>
          )}
        </View>
      )}

      {/* ═══════════════════════════════════════
          DIVERGENCES
         ═══════════════════════════════════════ */}
      {(result.divergences?.length ?? 0) > 0 && (
        <View>
          <SectionHeader icon="git-pull-request" title="Divergences" subtitle="Price vs indicator divergences" />
          <DivergenceCard divergences={result.divergences} />
        </View>
      )}

      {/* ═══════════════════════════════════════
          CANDLESTICK PATTERNS
         ═══════════════════════════════════════ */}
      <View>
        <SectionHeader icon="flame" title="Candlestick Patterns" subtitle="Single & multi-candle formations" />
        <View style={styles.subSection}>
          <PatternSection title="Single Candle" icon="ellipse" patterns={result.singleCandlePatterns} />
          <PatternSection title="Multi-Candle" icon="layers" patterns={result.multiCandlePatterns} />
        </View>
      </View>

      {/* ═══════════════════════════════════════
          CHART PATTERNS
         ═══════════════════════════════════════ */}
      <View>
        <SectionHeader icon="git-branch" title="Chart Patterns" subtitle="Geometric formations & structures" />
        <PatternSection title="Chart Patterns" icon="trending-up" patterns={result.chartPatterns} />
      </View>

      {/* ═══════════════════════════════════════
          FIBONACCI RETRACEMENT
         ═══════════════════════════════════════ */}
      {result.fibonacciAnalysis && (
        <View>
          <SectionHeader icon="resize" title="Fibonacci Retracement" subtitle="Key retracement levels" />
          <FibonacciCard fib={result.fibonacciAnalysis} />
        </View>
      )}

      {/* ═══════════════════════════════════════
          SUPPORT & RESISTANCE
         ═══════════════════════════════════════ */}
      {(result.supportResistanceLevels?.length ?? 0) > 0 && (
        <View>
          <SectionHeader icon="git-compare" title="Support & Resistance" subtitle="Key price levels" />
          <View style={styles.subSection}>
            {result.supportResistanceLevels.map((level, i) => (
              <SupportResistanceRow key={i} level={level} />
            ))}
          </View>
        </View>
      )}

      {/* ═══════════════════════════════════════
          MARKET STRUCTURE / SMC
         ═══════════════════════════════════════ */}
      {result.marketStructure && (
        <View>
          <SectionHeader icon="layers" title="Market Structure" subtitle="Smart money concepts & structure" />
          <MarketStructureCard structure={result.marketStructure} />
        </View>
      )}

      {/* ═══════════════════════════════════════
          GAP ANALYSIS
         ═══════════════════════════════════════ */}
      {(result.gaps?.length ?? 0) > 0 && (
        <View>
          <SectionHeader icon="code-working" title="Gap Analysis" subtitle="Price gaps between candles" />
          <GapCard gaps={result.gaps} />
        </View>
      )}

      {/* ═══════════════════════════════════════
          ICHIMOKU CLOUD
         ═══════════════════════════════════════ */}
      {result.ichimoku && (
        <View>
          <SectionHeader icon="cloud" title="Ichimoku Cloud" subtitle="Cloud, TK cross & price position" />
          <IchimokuCard ichimoku={result.ichimoku} />
        </View>
      )}

      {/* ═══════════════════════════════════════
          TRADING IMPLICATION
         ═══════════════════════════════════════ */}
      <View style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
        <SectionHeader icon="bulb" title="Trading Implication" />
        <ThemedText variant="body" style={{ lineHeight: 24, color: colors.textSecondary }}>
          {result.tradingImplication}
        </ThemedText>
      </View>

      {/* ═══════════════════════════════════════
          RISK NOTE
         ═══════════════════════════════════════ */}
      {result.riskRewardNote && (
        <View style={[styles.riskCard, { backgroundColor: colors.bearishLight, borderColor: colors.bearish + '44' }]}>
          <View style={styles.riskHeader}>
            <Ionicons name="warning" size={16} color={colors.bearish} />
            <ThemedText variant="caption" style={{ fontWeight: '700', color: colors.bearish, letterSpacing: 0.5, textTransform: 'uppercase', fontSize: 11 }}>
              Risk Note
            </ThemedText>
          </View>
          <ThemedText variant="caption" style={{ lineHeight: 20, color: colors.bearish }}>
            {result.riskRewardNote}
          </ThemedText>
        </View>
      )}

      {/* ═══════════════════════════════════════
          DISCLAIMER
         ═══════════════════════════════════════ */}
      <View style={styles.disclaimer}>
        <Ionicons name="information-circle-outline" size={14} color={colors.textSecondary} />
        <ThemedText variant="caption" style={{ flex: 1, color: colors.textSecondary, fontSize: 11, lineHeight: 16 }}>
          This analysis is AI-generated and for educational purposes only. Not financial advice. Always do your own research before trading.
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  banner: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    gap: spacing.md,
  },
  sentimentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  sentimentTextBlock: {
    flex: 1,
  },
  sentimentLabel: {
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  sentimentIconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeframeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  card: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  subSection: {
    gap: spacing.sm,
  },
  subLabel: {
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontSize: 10,
    marginBottom: 2,
  },
  riskCard: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    gap: spacing.sm,
  },
  riskHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingTop: spacing.sm,
    opacity: 0.6,
  },
});
