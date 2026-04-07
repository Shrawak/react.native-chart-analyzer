import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'title' | 'subtitle' | 'body' | 'caption';
}

export function ThemedText({ variant = 'body', style, ...props }: ThemedTextProps) {
  const { colors } = useTheme();

  return (
    <Text
      style={[
        styles.base,
        variant === 'title' && styles.title,
        variant === 'subtitle' && styles.subtitle,
        variant === 'body' && styles.body,
        variant === 'caption' && styles.caption,
        { color: variant === 'caption' ? colors.textSecondary : colors.text },
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: { fontWeight: '400' },
  title: { fontSize: 28, fontWeight: '700', letterSpacing: -0.5 },
  subtitle: { fontSize: 18, fontWeight: '600' },
  body: { fontSize: 16 },
  caption: { fontSize: 13 },
});
