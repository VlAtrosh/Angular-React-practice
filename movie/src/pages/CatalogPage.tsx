import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import GenreSelect from '../components/GenreSelect';
import MovieCard from '../components/MovieCard';
import { movies, genres } from '../data/movies';

export default function CatalogPage() {
  const [query, setQuery] = useState<string>('');
  const [genre, setGenre] = useState<string>('');

  const trimmedQuery = query.trim().toLowerCase();

  const filtered = movies.filter((movie) => {
    const matchesQuery =
      trimmedQuery.length < 2 || movie.title.toLowerCase().includes(trimmedQuery);
    const matchesGenre = !genre || movie.genre === genre;
    return matchesQuery && matchesGenre;
  });

  return (
    <div className="catalog">
      <h1>Каталог фильмов</h1>

      <div className="filters">
        <SearchBar value={query} onChange={setQuery} />
        <GenreSelect value={genre} onChange={setGenre} genres={genres} />
      </div>

      {filtered.length === 0 ? (
        <p className="empty">Ничего не найдено</p>
      ) : (
        <div className="grid">
          {filtered.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
