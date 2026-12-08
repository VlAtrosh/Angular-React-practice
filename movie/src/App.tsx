import { Routes, Route } from 'react-router-dom';
import CatalogPage from './pages/CatalogPage';
import MoviePage from './pages/MoviePage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CatalogPage />} />
      <Route path="/movie/:id" element={<MoviePage />} />
      <Route path="*" element={<h2 style={{ padding: 20 }}>Страница не найдена</h2>} />
    </Routes>
  );
}
