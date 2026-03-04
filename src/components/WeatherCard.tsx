import { type Weather } from '@/types/weather';

interface WeatherCardProps {
  weather: Weather;
}

export const WeatherCard = ({ weather }: WeatherCardProps) => {
  const iconUrl = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">{weather.name}</h2>
          <p className="text-gray-500">{weather.sys.country}</p>
        </div>
        <img src={iconUrl} alt={weather.weather[0].description} className="w-20 h-20" />
      </div>

      <div className="mb-6">
        <div className="text-6xl font-bold text-indigo-600">
          {Math.round(weather.main.temp)}°C
        </div>
        <p className="text-xl text-gray-600 capitalize mt-2">
          {weather.weather[0].description}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-500">Feels Like</p>
          <p className="text-xl font-semibold text-gray-800">
            {Math.round(weather.main.feels_like)}°C
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-500">Humidity</p>
          <p className="text-xl font-semibold text-gray-800">
            {weather.main.humidity}%
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-500">Wind Speed</p>
          <p className="text-xl font-semibold text-gray-800">
            {weather.wind.speed} m/s
          </p>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-500">Pressure</p>
          <p className="text-xl font-semibold text-gray-800">
            {weather.main.pressure} hPa
          </p>
        </div>
      </div>
    </div>
  );
};
