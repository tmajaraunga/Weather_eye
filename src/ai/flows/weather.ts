
'use server';

import { ai } from '../genkit';
import { z } from 'zod';
import type { WeatherData } from '@/lib/types';

export const summarizeWeather = ai.defineFlow(
  {
    name: 'summarizeWeather',
    inputSchema: z.custom<WeatherData>(),
    outputSchema: z.string(),
  },
  async (weatherData) => {
    const prompt = `You are a friendly and helpful weather assistant called Weather Eye.
    Based on the following weather forecast data for the next 24 hours for ${weatherData.city.name}, provide a concise and easy-to-understand summary for a general audience.
    
    - Mention the general trend (e.g., "getting warmer," "expect rain later today").
    - Highlight any significant events like rain, snow, or strong winds.
    - Give a feel for the temperature range in Fahrenheit.
    - Keep it short (2-3 sentences), conversational, and use a positive tone.

    Here is the raw weather data for context:
    ${JSON.stringify(weatherData.list, null, 2)}
    `;

    try {
      const llmResponse = await ai.generate({
        prompt: prompt,
        model: 'googleai/gemini-pro',
      });
      return llmResponse.text();
    } catch (error) {
      console.error('Error generating AI weather summary:', error);
      return "I'm having trouble analyzing the weather right now, but you can still check the detailed forecast below!";
    }
  }
);
