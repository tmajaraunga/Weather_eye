'use client';

import { useFormState } from 'react-dom';
import { getWeatherForecast } from '@/lib/actions';
import type { WeatherState } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { SubmitButton } from '@/components/submit-button';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertCircle } from 'lucide-react';
import WeatherDisplay from './weather-display';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState: WeatherState = {};

export default function WeatherPage() {
  const [state, formAction] = useFormState(getWeatherForecast, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
    // Reset form after successful submission
    if (state.weatherData) {
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <div className="container py-8 px-4 md:px-6">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tighter mb-4">
          24-Hour Weather Forecast
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Enter a city name to get the current weather and a 24-hour forecast, complete with an AI-powered summary.
        </p>
      </section>

      <section className="max-w-xl mx-auto mb-12">
        <form ref={formRef} action={formAction} className="flex gap-2">
          <Input
            id="city"
            name="city"
            type="text"
            placeholder="E.g., London, New York, Tokyo"
            required
            className="flex-grow text-base"
          />
          <SubmitButton />
        </form>
      </section>

      <section>
        {state.weatherData && state.aiSummary && (
          <div key={state.timestamp} className="animate-in fade-in slide-in-from-bottom-5 duration-500">
            <WeatherDisplay weatherData={state.weatherData} aiSummary={state.aiSummary} />
          </div>
        )}
      </section>
    </div>
  );
}
