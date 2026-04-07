import React from 'react';
import { TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  onPress: () => void;
  loading: boolean;
  disabled: boolean;
}

export function AnalyzeButton({ onPress, loading, disabled }: Props) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: disabled ? colors.neutral : colors.primary },
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color="#FFFFFF" size="small" />
      ) : (
        <Ionicons name="analytics" size={22} color="#FFFFFF" />
      )}
      <ThemedText variant="subtitle" style={styles.text}>
        {loading ? 'Analyzing...' : 'Analyze Chart'}
      </ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  text: {
    color: '#FFFFFF',
  },
});
