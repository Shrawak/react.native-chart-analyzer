import React from 'react';
import { View, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { useAnalysisHistory } from '@/hooks/useAnalysisHistory';
import { HistoryListItem } from '@/components/HistoryListItem';
import { EmptyState } from '@/components/EmptyState';
import { ThemedText } from '@/components/ThemedText';
import { spacing } from '@/theme/spacing';

export default function HistoryScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  const { history, isLoading, clear } = useAnalysisHistory();

  const handleClear = () => {
    Alert.alert('Clear History', 'Are you sure you want to delete all analysis history?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Clear All', style: 'destructive', onPress: clear },
    ]);
  };

  if (!isLoading && history.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <EmptyState
          icon="time-outline"
          title="No History Yet"
          subtitle="Your chart analyses will appear here after you analyze your first chart."
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {history.length > 0 && (
        <View style={styles.header}>
          <ThemedText variant="caption">{history.length} analyses</ThemedText>
          <TouchableOpacity onPress={handleClear}>
            <ThemedText variant="caption" style={{ color: colors.bearish }}>
              Clear All
            </ThemedText>
          </TouchableOpacity>
        </View>
      )}
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HistoryListItem
            item={item}
            onPress={() =>
              router.push(`/analysis?source=history&id=${item.id}`)
            }
          />
        )}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  list: {
    padding: spacing.md,
  },
});
