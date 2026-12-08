interface GenreSelectProps {
  value: string;
  onChange: (value: string) => void;
  genres: string[];
}

export default function GenreSelect({ value, onChange, genres }: GenreSelectProps) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Все жанры</option>
      {genres.map((genre) => (
        <option key={genre} value={genre}>
          {genre}
        </option>
      ))}
    </select>
  );
}
