import React, { useEffect, useState } from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { useChartAnalysis } from '@/hooks/useChartAnalysis';
import { ImagePreview } from '@/components/ImagePreview';
import { ReportCard } from '@/components/ReportCard';
import { LoadingOverlay } from '@/components/LoadingOverlay';
import { ThemedText } from '@/components/ThemedText';
import { getPendingAnalysis, clearPendingAnalysis } from '@/services/storage/pendingAnalysis';
import * as historyStorage from '@/services/storage/historyStorage';
import { ChartAnalysisResult, HistoryEntry } from '@/types/analysis';
import { spacing } from '@/theme/spacing';

export default function AnalysisScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams<{ source: string; id?: string }>();
  const mutation = useChartAnalysis();

  const [imageUri, setImageUri] = useState<string>('');
  const [result, setResult] = useState<ChartAnalysisResult | null>(null);
  const [savedToHistory, setSavedToHistory] = useState(false);

  useEffect(() => {
    if (params.source === 'new') {
      const pending = getPendingAnalysis();
      if (!pending) {
        router.back();
        return;
      }
      setImageUri(pending.imageUri);
      mutation.mutate(
        { imageBase64: pending.imageBase64, mimeType: pending.mimeType },
        {
          onSuccess: async (data) => {
            setResult(data);
            await historyStorage.saveAnalysis(pending.imageUri, data);
            setSavedToHistory(true);
            clearPendingAnalysis();
          },
        }
      );
    } else if (params.source === 'history' && params.id) {
      loadFromHistory(params.id);
    }
  }, []);

  const loadFromHistory = async (id: string) => {
    const history = await historyStorage.getHistory();
    const entry = history.find((e: HistoryEntry) => e.id === id);
    if (entry) {
      setImageUri(entry.imageUri);
      setResult(entry.result);
      setSavedToHistory(true);
    }
  };

  const handleRetry = () => {
    const pending = getPendingAnalysis();
    if (pending) {
      mutation.mutate(
        { imageBase64: pending.imageBase64, mimeType: pending.mimeType },
        {
          onSuccess: async (data) => {
            setResult(data);
            if (!savedToHistory) {
              await historyStorage.saveAnalysis(pending.imageUri, data);
              setSavedToHistory(true);
              clearPendingAnalysis();
            }
          },
        }
      );
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LoadingOverlay visible={mutation.isPending} />

      <ScrollView contentContainerStyle={styles.content}>
        {imageUri ? <ImagePreview uri={imageUri} /> : null}

        {mutation.isError && (
          <View style={[styles.errorBox, { backgroundColor: colors.bearishLight }]}>
            <ThemedText variant="body" style={{ color: colors.bearish, fontWeight: '600' }}>
              Analysis Failed
            </ThemedText>
            <ThemedText variant="caption" style={{ color: colors.bearish }}>
              {mutation.error?.message ?? 'Something went wrong. Please try again.'}
            </ThemedText>
            <TouchableOpacity
              style={[styles.retryButton, { backgroundColor: colors.bearish }]}
              onPress={handleRetry}
            >
              <ThemedText variant="body" style={{ color: '#FFFFFF', fontWeight: '600' }}>
                Retry Analysis
              </ThemedText>
            </TouchableOpacity>
          </View>
        )}

        {result && <ReportCard result={result} />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  errorBox: {
    padding: spacing.md,
    borderRadius: 12,
    gap: spacing.sm,
  },
  retryButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: spacing.xs,
  },
});
