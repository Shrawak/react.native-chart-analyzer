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
      {/* ── Sentiment Banner ── */}
      <View style={[styles.banner, { backgroundColor: sentimentBg, borderColor: colors.border }]}>
        <View style={styles.bannerTop}>
          <View style={styles.bannerLeft}>
            <View style={[styles.sentimentIconBox, { backgroundColor: sentimentColor + '22' }]}>
              <Ionicons name={sentimentIcon as any} size={28} color={sentimentColor} />
            </View>
            <View>
              <ThemedText variant="caption" style={{ color: colors.textSecondary, fontSize: 10, letterSpacing: 1, textTransform: 'uppercase' }}>
                Overall Sentiment
              </ThemedText>
              <ThemedText variant="title" style={{ color: sentimentColor, fontSize: 24, textTransform: 'uppercase' }}>
                {result.overallSentiment}
              </ThemedText>
            </View>
          </View>
          <View style={[styles.timeframeBadge, { backgroundColor: colors.background }]}>
            <Ionicons name="time-outline" size={12} color={colors.textSecondary} />
            <ThemedText variant="caption" style={{ fontWeight: '600' }}>
              {result.timeframeEstimate}
            </ThemedText>
          </View>
        </View>
        <View style={{ marginTop: spacing.md }}>
          <ConfidenceMeter score={result.confidenceScore} />
        </View>
      </View>

      {/* ── Summary ── */}
      <View style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
        <SectionHeader icon="document-text" title="Summary" />
        <ThemedText variant="body" style={{ lineHeight: 24, color: colors.textSecondary }}>
          {result.summary}
        </ThemedText>
      </View>

      {/* ── Price Action ── */}
      {priceAction && (
        <View>
          <SectionHeader icon="pulse" title="Price Action" subtitle="Trend, volume & momentum" />
          <PriceActionCard priceAction={priceAction} />
        </View>
      )}

      {/* ── Technical Indicators ── */}
      {hasIndicators && (
        <View>
          <SectionHeader icon="analytics" title="Technical Indicators" subtitle="RSI, MACD & moving averages" />

          {/* RSI & MACD side by side */}
          {(ti.rsi || ti.macd) && (
            <View style={styles.indicatorRow}>
              {ti.rsi && <IndicatorCard indicator={ti.rsi} large />}
              {ti.macd && <IndicatorCard indicator={ti.macd} large />}
            </View>
          )}

          {/* Moving Averages */}
          {ti.movingAverages?.length > 0 && (
            <View style={styles.maContainer}>
              <ThemedText variant="caption" style={styles.subLabel}>Moving Averages</ThemedText>
              {ti.movingAverages.map((ma, i) => (
                <MovingAverageRow key={i} ma={ma} />
              ))}
            </View>
          )}

          {/* Other indicators */}
          {ti.otherIndicators?.length > 0 && (
            <View style={styles.otherIndicators}>
              {ti.otherIndicators.map((ind, i) => (
                <IndicatorCard key={i} indicator={ind} />
              ))}
            </View>
          )}
        </View>
      )}

      {/* ── Candlestick Patterns ── */}
      <View>
        <SectionHeader icon="flame" title="Candlestick Patterns" subtitle="Single & multi-candle formations" />
        <View style={styles.patternGroup}>
          <PatternSection title="Single Candle" icon="ellipse" patterns={result.singleCandlePatterns} />
          <PatternSection title="Multi-Candle" icon="layers" patterns={result.multiCandlePatterns} />
        </View>
      </View>

      {/* ── Chart Patterns ── */}
      <View>
        <SectionHeader icon="git-branch" title="Chart Patterns" subtitle="Geometric formations & structures" />
        <PatternSection title="Chart Patterns" icon="trending-up" patterns={result.chartPatterns} />
      </View>

      {/* ── Support & Resistance ── */}
      {result.supportResistanceLevels?.length > 0 && (
        <View>
          <SectionHeader icon="git-compare" title="Support & Resistance" subtitle="Key price levels" />
          <View style={styles.srList}>
            {result.supportResistanceLevels.map((level, i) => (
              <SupportResistanceRow key={i} level={level} />
            ))}
          </View>
        </View>
      )}

      {/* ── Trading Implication ── */}
      <View style={[styles.card, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
        <SectionHeader icon="bulb" title="Trading Implication" />
        <ThemedText variant="body" style={{ lineHeight: 24, color: colors.textSecondary }}>
          {result.tradingImplication}
        </ThemedText>
      </View>

      {/* ── Risk Note ── */}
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

      {/* ── Disclaimer ── */}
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
  },
  bannerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  bannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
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
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  card: {
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  indicatorRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  maContainer: {
    marginTop: spacing.sm,
    gap: spacing.xs,
  },
  subLabel: {
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontSize: 10,
    marginBottom: 2,
  },
  otherIndicators: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  patternGroup: {
    gap: spacing.sm,
  },
  srList: {
    gap: spacing.sm,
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
