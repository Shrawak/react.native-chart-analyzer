import { useState, useCallback } from 'react';
import { useFocusEffect } from 'expo-router';
import { HistoryEntry, ChartAnalysisResult } from '@/types/analysis';
import * as historyStorage from '@/services/storage/historyStorage';

export function useAnalysisHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadHistory = useCallback(() => {
    (async () => {
      setIsLoading(true);
      const data = await historyStorage.getHistory();
      setHistory(data);
      setIsLoading(false);
    })();
  }, []);

  useFocusEffect(loadHistory);

  const save = async (imageUri: string, result: ChartAnalysisResult) => {
    const entry = await historyStorage.saveAnalysis(imageUri, result);
    setHistory((prev) => [entry, ...prev]);
    return entry;
  };

  const remove = async (id: string) => {
    await historyStorage.deleteAnalysis(id);
    setHistory((prev) => prev.filter((e) => e.id !== id));
  };

  const clear = async () => {
    await historyStorage.clearHistory();
    setHistory([]);
  };

  return { history, isLoading, save, remove, clear, refresh: loadHistory };
}
