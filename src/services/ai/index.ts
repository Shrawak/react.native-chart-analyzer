import { AIProvider } from './types';
import { GeminiProvider } from './geminiProvider';

export const getAIProvider = (): AIProvider => new GeminiProvider();
