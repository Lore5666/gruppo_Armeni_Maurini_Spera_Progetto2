const TYPES = [['all', 'Tutti'], ['movie', 'Film'], ['tv', 'Serie TV'], ['kids', 'Bambini']];

export default function SearchFilters({ f, genres, onChange, onReset }) {
  return (
    <section className="filters" aria-label="Filtri">
      <div className="row">
        <div className="tabs" role="group" aria-label="Tipologia">
          {TYPES.map(([v, l]) => (
            <button key={v} className={f.type === v ? 'on' : ''} aria-pressed={f.type === v} onClick={() => onChange({ type: v })}>{l}</button>
          ))}
        </div>
        <div className="right">
          <label>Ordina per
            <select value={f.sort} onChange={e => onChange({ sort: e.target.value })}>
              <option value="popularity">Popolarità</option>
              <option value="year">Anno di uscita</option>
              <option value="title">Titolo A-Z</option>
            </select>
          </label>
          <button className="ghost" onClick={onReset}>Azzera filtri</button>
        </div>
      </div>
      <div className="chipbar" role="group" aria-label="Genere">
        {genres.map(g => {
          const on = String(g.id) === f.genre;
          return <button key={g.id} className={on ? 'on' : ''} aria-pressed={on} onClick={() => onChange({ genre: on ? '' : String(g.id) })}>{g.name}</button>;
        })}
      </div>
    </section>
  );
}
