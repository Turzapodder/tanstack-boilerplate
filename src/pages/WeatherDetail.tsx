import { useParams, useNavigate } from 'react-router-dom';
import { useWeather, useForecast } from '@/hooks/useWeather';
import { SearchBar } from '@/components/SearchBar';
import { WeatherCard } from '@/components/WeatherCard';
import { ForecastCard } from '@/components/ForecastCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage';

export const WeatherDetail = () => {
  const { city = '' } = useParams<{ city: string }>();
  const navigate = useNavigate();
  const decodedCity = decodeURIComponent(city);

  const { data: weather, isLoading: weatherLoading, error: weatherError } = useWeather(decodedCity);
  const { data: forecast, isLoading: forecastLoading } = useForecast(decodedCity);

  const handleSearch = (newCity: string) => {
    navigate(`/weather/${encodeURIComponent(newCity)}`);
  };

  return (
    <div>
      <SearchBar onSearch={handleSearch} defaultValue={decodedCity} />

      {weatherLoading && <LoadingSpinner />}

      {weatherError && (
        <ErrorMessage message={weatherError.message || 'Failed to fetch weather data'} />
      )}

      {weather && (
        <>
          <WeatherCard weather={weather} />
          {forecastLoading && <LoadingSpinner />}
          {forecast && <ForecastCard forecast={forecast} />}
        </>
      )}
    </div>
  );
};
