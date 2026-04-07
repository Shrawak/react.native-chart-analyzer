import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { useImagePicker } from '@/hooks/useImagePicker';
import { ImageSourcePicker } from '@/components/ImageSourcePicker';
import { ImagePreview } from '@/components/ImagePreview';
import { AnalyzeButton } from '@/components/AnalyzeButton';
import { ThemedText } from '@/components/ThemedText';
import { setPendingAnalysis } from '@/services/storage/pendingAnalysis';
import { spacing } from '@/theme/spacing';

export default function HomeScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { image, pickFromGallery, takePhoto, clearImage } = useImagePicker();

  const handleAnalyze = () => {
    if (!image) return;
    setPendingAnalysis({
      imageUri: image.uri,
      imageBase64: image.base64,
      mimeType: image.mimeType,
    });
    router.push('/analysis?source=new');
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
    >
      {!image ? (
        <>
          <View style={styles.header}>
            <ThemedText variant="title">Analyze Your Chart</ThemedText>
            <ThemedText variant="caption" style={{ lineHeight: 20 }}>
              Take a photo or upload a candlestick chart to identify patterns, support/resistance
              levels, and get trading insights.
            </ThemedText>
          </View>
          <ImageSourcePicker onTakePhoto={takePhoto} onPickFromGallery={pickFromGallery} />
        </>
      ) : (
        <>
          <ImagePreview uri={image.uri} onRemove={clearImage} />
          <AnalyzeButton onPress={handleAnalyze} loading={false} disabled={false} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    gap: spacing.lg,
  },
  header: {
    gap: spacing.sm,
    paddingTop: spacing.md,
  },
});
