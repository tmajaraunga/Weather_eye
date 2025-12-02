import type { WeatherData } from '@/lib/types';
import ForecastCard from './forecast-card';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Bot } from 'lucide-react';

interface WeatherDisplayProps {
  weatherData: WeatherData;
  aiSummary: string;
}

export default function WeatherDisplay({ weatherData, aiSummary }: WeatherDisplayProps) {
  return (
    <div className="space-y-8">
        <Card className="bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg">
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                <Bot className="h-8 w-8 text-primary"/>
                <CardTitle className="font-headline text-2xl">AI Summary for {weatherData.city.name}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-lg text-foreground/90">{aiSummary}</p>
            </CardContent>
        </Card>

        <div>
            <h2 className="text-2xl font-bold font-headline mb-4 text-center md:text-left">
                Next 24 Hours
            </h2>
            <div className="relative">
                <div className="flex space-x-4 overflow-x-auto pb-4 -mx-4 px-4">
                    {weatherData.list.map((forecast, index) => (
                        <ForecastCard key={forecast.dt} forecast={forecast} />
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
}
