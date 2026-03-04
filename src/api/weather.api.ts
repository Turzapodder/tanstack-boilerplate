import { axiosInstance } from '@/lib/axios';
import { type Weather, WeatherSchema, type Forecast, ForecastSchema } from '@/types/weather';

export const weatherApi = {
  getCurrentWeather: async (city: string): Promise<Weather> => {
    const { data } = await axiosInstance.get('/weather', {
      params: { q: city },
    });
    return WeatherSchema.parse(data);
  },

  getForecast: async (city: string): Promise<Forecast> => {
    const { data } = await axiosInstance.get('/forecast', {
      params: { q: city, cnt: 8 },
    });
    return ForecastSchema.parse(data);
  },
};
