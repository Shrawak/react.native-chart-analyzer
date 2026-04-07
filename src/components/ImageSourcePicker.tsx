import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { ThemedText } from './ThemedText';
import { spacing, borderRadius } from '@/theme/spacing';

interface Props {
  onTakePhoto: () => void;
  onPickFromGallery: () => void;
}

export function ImageSourcePicker({ onTakePhoto, onPickFromGallery }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={onTakePhoto}
        activeOpacity={0.8}
      >
        <Ionicons name="camera" size={32} color="#FFFFFF" />
        <ThemedText variant="subtitle" style={styles.buttonText}>
          Take Photo
        </ThemedText>
        <ThemedText variant="caption" style={styles.buttonCaption}>
          Capture a chart with your camera
        </ThemedText>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}
        onPress={onPickFromGallery}
        activeOpacity={0.8}
      >
        <Ionicons name="images" size={32} color={colors.primary} />
        <ThemedText variant="subtitle" style={{ color: colors.text }}>
          Choose from Gallery
        </ThemedText>
        <ThemedText variant="caption">
          Select an existing chart image
        </ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  button: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    gap: spacing.sm,
  },
  buttonText: {
    color: '#FFFFFF',
  },
  buttonCaption: {
    color: 'rgba(255,255,255,0.8)',
  },
});
