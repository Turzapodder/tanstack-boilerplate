# Weather App

A production-grade weather application built with React, TypeScript, TanStack Query, React Router, and Tailwind CSS.

## Features

- 🌤️ Real-time weather data from OpenWeatherMap API
- 📊 3-hour weather forecast
- 🔍 City search functionality
- 🎨 Clean, responsive UI with Tailwind CSS
- ⚡ Fast data fetching with TanStack Query
- 🛣️ Client-side routing with React Router
- 🔒 Type-safe API calls with Zod validation
- 📦 Production-ready architecture

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **TanStack Query** - Data fetching and caching
- **React Router** - Routing
- **Axios** - HTTP client
- **Zod** - Schema validation
- **Tailwind CSS** - Styling
- **Vite** - Build tool

## Project Structure

```
src/
├── api/              # API service layer
├── components/       # Reusable UI components
├── hooks/            # Custom React hooks
├── layouts/          # Layout components
├── lib/              # Library configurations
├── pages/            # Page components
├── providers/        # Context providers
└── types/            # TypeScript types
```

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```

4. Get your API key from [OpenWeatherMap](https://openweathermap.org/api) and add it to `.env`:
   ```
   VITE_WEATHER_API_KEY=your_api_key_here
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## API Integration

The app uses OpenWeatherMap API with:
- Current weather endpoint
- 3-hour forecast endpoint
- Metric units (Celsius)
- Axios interceptors for error handling
- Zod schema validation for type safety

## Best Practices

- ✅ Separation of concerns (API, hooks, components)
- ✅ Type-safe API calls with Zod validation
- ✅ Centralized Axios configuration with interceptors
- ✅ TanStack Query for caching and state management
- ✅ Path aliases for clean imports (@/)
- ✅ Responsive design with Tailwind CSS
- ✅ Error handling and loading states
- ✅ Clean component architecture
