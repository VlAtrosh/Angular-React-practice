interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const showHint = value.length > 0 && value.trim().length < 2;

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Поиск по названию..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {showHint && <span className="hint">Введите минимум 2 символа</span>}
    </div>
  );
}
