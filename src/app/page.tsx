import Header from '@/components/header';
import WeatherPage from '@/components/weather-page';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 w-full">
        <WeatherPage />
      </main>
    </div>
  );
}
