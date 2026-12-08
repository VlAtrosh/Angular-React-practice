import { useParams, useNavigate } from 'react-router-dom';
import { movies } from '../data/movies';

export default function MoviePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const movie = movies.find((m) => String(m.id) === id);

  if (!movie) {
    return (
      <div className="movie-page">
        <h2>Фильм не найден</h2>
        <button onClick={() => navigate(-1)}>Назад</button>
      </div>
    );
  }

  return (
    <div className="movie-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className="movie-details">
        <img src={movie.poster} alt={movie.title} />
        <div>
          <h2>{movie.title}</h2>
          <p>
            <b>Год:</b> {movie.year}
          </p>
          <p>
            <b>Жанр:</b> {movie.genre}
          </p>
          <p>
            <b>Рейтинг:</b> ★ {movie.rating}
          </p>
        </div>
      </div>
    </div>
  );
}
