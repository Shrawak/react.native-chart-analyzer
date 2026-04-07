import { ChartAnalysisResult } from '@/types/analysis';

export interface AIProvider {
  analyzeChart(imageBase64: string, mimeType: string): Promise<ChartAnalysisResult>;
}
