import MediaCard from './MediaCard';

export default function CatalogGrid({ items, status, error, onRetry, onOpen, onReset, isFav }) {
  if (status === 'loading') return <div className="grid" aria-busy="true">{Array.from({ length: 12 }, (_, i) => <div key={i} className="skeleton" />)}</div>;
  if (status === 'error') return (
    <div className="state" role="alert"><p>{error}</p><button onClick={onRetry}>Riprova</button></div>
  );
  if (!items.length) return (
    <div className="state"><p>Nessun risultato. Cambia parola chiave o togli qualche filtro.</p><button onClick={onReset}>Azzera filtri</button></div>
  );
  return (
    <div className="grid">
      {items.map(i => <MediaCard key={i.type + i.id} item={i} onOpen={onOpen} favorite={isFav(i)} />)}
    </div>
  );
}
