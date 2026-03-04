import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchBar } from '@/components/SearchBar';

export const Home = () => {
  const navigate = useNavigate();
  const [recentSearches] = useState<string[]>(['London', 'New York', 'Tokyo', 'Paris']);

  const handleSearch = (city: string) => {
    navigate(`/weather/${encodeURIComponent(city)}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)]">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Weather Forecast
        </h1>
        <p className="text-xl text-gray-600">
          Get real-time weather information for any city
        </p>
      </div>

      <SearchBar onSearch={handleSearch} />

      <div className="mt-8">
        <p className="text-sm text-gray-500 mb-3">Popular cities:</p>
        <div className="flex flex-wrap gap-2 justify-center">
          {recentSearches.map((city) => (
            <button
              key={city}
              onClick={() => handleSearch(city)}
              className="px-8 py-4 bg-white text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors shadow-sm"
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};


