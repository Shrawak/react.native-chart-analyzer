import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { PatternBadge } from './PatternBadge';
import { PatternDetection } from '@/types/analysis';
import { spacing, borderRadius } from '@/theme/spacing';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface Props {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  patterns: PatternDetection[];
}

export function PatternSection({ title, icon, patterns }: Props) {
  const { colors } = useTheme();
  const detected = patterns.filter((p) => p.detected);
  const [expanded, setExpanded] = useState(false);

  if (detected.length === 0) return null;

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <TouchableOpacity style={styles.header} onPress={toggleExpand} activeOpacity={0.7}>
        <View style={[styles.iconBox, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name={icon} size={14} color={colors.primary} />
        </View>
        <View style={styles.titleContainer}>
          <ThemedText variant="body" style={{ fontWeight: '600' }}>{title}</ThemedText>
          <ThemedText variant="caption" style={{ color: colors.textSecondary }}>
            {detected.length} detected
          </ThemedText>
        </View>
        <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textSecondary} />
      </TouchableOpacity>

      <View style={styles.badges}>
        {detected.map((pattern) => (
          <PatternBadge key={pattern.name} pattern={pattern} />
        ))}
      </View>

      {expanded && (
        <View style={[styles.details, { borderTopColor: colors.border }]}>
          {detected.map((pattern) => (
            <View key={`d-${pattern.name}`} style={[styles.detailRow, { backgroundColor: colors.background }]}>
              <View style={styles.detailHeader}>
                <ThemedText variant="caption" style={{ fontWeight: '700' }}>
                  {pattern.name}
                </ThemedText>
                <ThemedText variant="caption" style={{ fontWeight: '600', color: colors.primary }}>
                  {pattern.confidence}%
                </ThemedText>
              </View>
              <ThemedText variant="caption" style={{ color: colors.textSecondary, lineHeight: 20 }}>
                {pattern.description}
              </ThemedText>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.md,
    borderWidth: 1,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.sm,
  },
  iconBox: {
    width: 28,
    height: 28,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  details: {
    borderTopWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
  },
  detailRow: {
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    gap: spacing.xs,
  },
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
