import { useMutation } from '@tanstack/react-query';
import { getAIProvider } from '@/services/ai';

interface AnalysisInput {
  imageBase64: string;
  mimeType: string;
}

export function useChartAnalysis() {
  return useMutation({
    mutationFn: ({ imageBase64, mimeType }: AnalysisInput) => {
      const provider = getAIProvider();
      return provider.analyzeChart(imageBase64, mimeType);
    },
  });
}
