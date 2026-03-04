import { useState, type FormEvent } from 'react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  defaultValue?: string;
}

export const SearchBar = ({ onSearch, defaultValue = '' }: SearchBarProps) => {
  const [city, setCity] = useState(defaultValue);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-8">
      <div className="flex gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          className="flex-1 px-6 py-4 text-lg rounded-xl border-2 border-gray-200 focus:border-indigo-500 focus:outline-none transition-colors"
        />
        <button
          type="submit"
          className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
        >
          Search
        </button>
      </div>
    </form>
  );
};
