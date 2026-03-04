import { type Forecast } from '@/types/weather';

interface ForecastCardProps {
  forecast: Forecast;
}

export const ForecastCard = ({ forecast }: ForecastCardProps) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mt-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">3-Hour Forecast</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {forecast.list.map((item) => {
          const time = new Date(item.dt * 1000).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          });
          const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

          return (
            <div
              key={item.dt}
              className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-4"
            >
              <p className="text-sm font-medium text-gray-600 mb-2">{time}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-indigo-600">
                    {Math.round(item.main.temp)}°C
                  </p>
                  <p className="text-xs text-gray-500 capitalize">
                    {item.weather[0].description}
                  </p>
                </div>
                <img src={iconUrl} alt={item.weather[0].description} className="w-12 h-12" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
