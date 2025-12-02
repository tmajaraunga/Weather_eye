'use server';

import { z } from 'zod';
import type { WeatherData, WeatherState } from './types';
import { summarizeWeather } from '@/ai/flows/weather';

const API_KEY = process.env.OPENWEATHER_API_KEY;
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/forecast';

const citySchema = z.string().min(2, 'City name must be at least 2 characters long.');

export async function getWeatherForecast(
  prevState: WeatherState,
  formData: FormData
): Promise<WeatherState> {

  if (!API_KEY) {
    return { error: 'OpenWeather API key is not configured.' };
  }
  
  const city = formData.get('city');

  const validation = citySchema.safeParse(city);
  if (!validation.success) {
    return { error: validation.error.errors[0].message };
  }

  const validatedCity = validation.data;

  try {
    const url = `${API_BASE_URL}?q=${validatedCity}&units=imperial&cnt=8&appid=${API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      const errorData = await response.json();
      if (response.status === 404) {
        return { error: `Could not find weather for "${validatedCity}". Please check the spelling.` };
      }
      return { error: errorData.message || 'An API error occurred.' };
    }

    const weatherData: WeatherData = await response.json();
    
    // Do not call AI if weather data is not valid
    if (weatherData.cod !== "200") {
        return { error: `Could not retrieve weather for "${validatedCity}".` };
    }
    
    const aiSummary = await summarizeWeather(weatherData);

    return { weatherData, aiSummary, timestamp: Date.now() };
  } catch (error) {
    console.error(error);
    return { error: 'A network error occurred. Please try again later.' };
  }
}
