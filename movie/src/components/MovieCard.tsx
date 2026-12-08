import { useNavigate } from 'react-router-dom';
import type { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const navigate = useNavigate();

  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${movie.id}`)}>
      <img src={movie.poster} alt={movie.title} />
      <div className="movie-card__body">
        <h3>{movie.title}</h3>
        <p className="meta">
          {movie.year} - {movie.genre}
        </p>
        <p className="rating">★ {movie.rating}</p>
      </div>
    </div>
  );
}
