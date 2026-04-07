export const GEMINI_CONFIG = {
  apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? '',
  model: 'gemini-2.5-flash',
  endpoint: 'https://generativelanguage.googleapis.com/v1beta/models',
  get url() {
    return `${this.endpoint}/${this.model}:generateContent?key=${this.apiKey}`;
  },
};
