import { useQuery } from '@tanstack/react-query';
import { weatherApi } from '@/api/weather.api';

export const useWeather = (city: string) => {
  return useQuery({
    queryKey: ['weather', city],
    queryFn: () => weatherApi.getCurrentWeather(city),
    enabled: !!city,
  });
};

export const useForecast = (city: string) => {
  return useQuery({
    queryKey: ['forecast', city],
    queryFn: () => weatherApi.getForecast(city),
    enabled: !!city,
  });
};
