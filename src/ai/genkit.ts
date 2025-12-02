import {genkit, type GenkitErrorCode} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [
    googleAI({
      apiVersion: 'v1beta',
      safetySettings: [
        {
          category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
          threshold: 'BLOCK_NONE',
        },
      ],
    }),
  ],
  model: 'googleai/gemini-pro',
  enableTracing: process.env.NODE_ENV !== 'production',
  // Log all errors and warnings to the console.
  // For production, you may want to change this to 'warn' or 'error'.
  logLevel: 'info',
});
