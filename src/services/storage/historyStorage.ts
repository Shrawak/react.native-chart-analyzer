import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, MAX_HISTORY_ITEMS } from '@/config/constants';
import { HistoryEntry, ChartAnalysisResult } from '@/types/analysis';

export async function getHistory(): Promise<HistoryEntry[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEYS.HISTORY);
  if (!raw) return [];
  return JSON.parse(raw);
}

export async function saveAnalysis(
  imageUri: string,
  result: ChartAnalysisResult
): Promise<HistoryEntry> {
  const history = await getHistory();

  const patternCount =
    result.singleCandlePatterns.filter((p) => p.detected).length +
    result.multiCandlePatterns.filter((p) => p.detected).length +
    result.chartPatterns.filter((p) => p.detected).length;

  const entry: HistoryEntry = {
    id: Date.now().toString(),
    timestamp: Date.now(),
    imageUri,
    result,
    patternCount,
  };

  const updated = [entry, ...history].slice(0, MAX_HISTORY_ITEMS);
  await AsyncStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
  return entry;
}

export async function deleteAnalysis(id: string): Promise<void> {
  const history = await getHistory();
  const updated = history.filter((entry) => entry.id !== id);
  await AsyncStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
}

export async function clearHistory(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEYS.HISTORY);
}
