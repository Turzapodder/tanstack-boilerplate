import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryProvider } from '@/providers/QueryProvider';
import { RootLayout } from '@/layouts/RootLayout';
import { Home } from '@/pages/Home';
import { WeatherDetail } from '@/pages/WeatherDetail';
import { NotFound } from '@/pages/NotFound';

function App() {
  return (
    <QueryProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RootLayout />}>
            <Route index element={<Home />} />
            <Route path="weather/:city" element={<WeatherDetail />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryProvider>
  );
}

export default App
