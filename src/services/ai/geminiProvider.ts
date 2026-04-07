import { GEMINI_CONFIG } from '@/config/gemini';
import { ChartAnalysisResult } from '@/types/analysis';
import { AIProvider } from './types';
import { CHART_ANALYSIS_PROMPT, RESPONSE_SCHEMA } from './prompt';

export class GeminiProvider implements AIProvider {
  async analyzeChart(imageBase64: string, mimeType: string): Promise<ChartAnalysisResult> {
    const response = await fetch(GEMINI_CONFIG.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { inlineData: { mimeType, data: imageBase64 } },
              { text: CHART_ANALYSIS_PROMPT },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
        },
      }),
    });

    if (!response.ok) {
      let apiMessage = '';
      try {
        const errBody = await response.json();
        apiMessage = errBody?.error?.message ?? '';
      } catch {}

      if (response.status === 429) {
        throw new Error('Rate limit reached. Please wait a minute and try again.');
      }
      if (response.status === 403 || response.status === 401) {
        throw new Error('Invalid API key. Please check your Gemini API key.');
      }
      if (response.status === 404) {
        throw new Error('Model not available on your account. Check Google AI Studio for supported models.');
      }
      throw new Error(apiMessage || `Analysis failed (${response.status}). Please try again.`);
    }

    const data = await response.json();

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      throw new Error('No analysis results received. The image may not be a valid chart.');
    }

    try {
      return JSON.parse(text) as ChartAnalysisResult;
    } catch {
      throw new Error('Failed to parse analysis results. Please try with a clearer chart image.');
    }
  }
}
