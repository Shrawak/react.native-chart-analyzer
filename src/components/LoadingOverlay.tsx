import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { spacing } from '@/theme/spacing';

interface Props {
  visible: boolean;
  message?: string;
}

export function LoadingOverlay({ visible, message = 'Analyzing chart...' }: Props) {
  const { colors } = useTheme();

  if (!visible) return null;

  return (
    <View style={[styles.overlay, { backgroundColor: colors.overlay }]}>
      <View style={[styles.content, { backgroundColor: colors.cardBackground }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <ThemedText variant="subtitle" style={{ textAlign: 'center' }}>
          {message}
        </ThemedText>
        <ThemedText variant="caption" style={{ textAlign: 'center' }}>
          This may take a few seconds
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  content: {
    padding: spacing.xl,
    borderRadius: 16,
    alignItems: 'center',
    gap: spacing.md,
    width: 250,
  },
});
