import type { Forecast } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import WeatherIcon from './weather-icon';
import { Droplets, Wind } from 'lucide-react';

interface ForecastCardProps {
  forecast: Forecast;
}

export default function ForecastCard({ forecast }: ForecastCardProps) {
  const time = new Date(forecast.dt_txt).toLocaleTimeString('en-US', {
    hour: 'numeric',
    hour12: true,
  });

  return (
    <Card className="min-w-[160px] flex-shrink-0 text-center shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{time}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3">
        <div className="w-20 h-20">
            <WeatherIcon iconCode={forecast.weather[0].icon} description={forecast.weather[0].description} />
        </div>
        <p className="text-3xl font-bold">{Math.round(forecast.main.temp)}°F</p>
        <p className="text-sm text-muted-foreground capitalize -mt-2">{forecast.weather[0].description}</p>
        <div className='flex flex-col gap-2 text-sm text-muted-foreground w-full pt-2 border-t'>
            <div className="flex justify-center items-center gap-2">
                <Droplets className="h-4 w-4" />
                <span>{forecast.main.humidity}%</span>
            </div>
            <div className="flex justify-center items-center gap-2">
                <Wind className="h-4 w-4" />
                <span>{Math.round(forecast.wind.speed)} mph</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
