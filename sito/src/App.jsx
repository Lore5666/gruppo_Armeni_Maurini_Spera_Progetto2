import { useEffect, useMemo, useState } from 'react';
import { getCatalog, getGenres } from './services/api';
import { useFavorites } from './services/favorites';
import Header from './components/Header';
import SearchFilters from './components/SearchFilters';
import CatalogGrid from './components/CatalogGrid';
import MediaDetail from './components/MediaDetail'
import Footer from './components/Footer';
import './styles/style.css';

const SORT = {
  popularity: (a, b) => b.popularity - a.popularity,
  year: (a, b) => (+b.year || 0) - (+a.year || 0),
  title: (a, b) => a.title.localeCompare(b.title, 'it'),
};
const INITIAL = { query: '', type: 'all', genre: '', sort: 'popularity' };

export default function App() {
  const [f, setF] = useState(INITIAL);
  const [view, setView] = useState(null);
  const [genres, setGenres] = useState([]);
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);
  const fav = useFavorites();
  const change = p => { setView(null); setF(o => ({ ...o, ...p })); };
  const reset = () => { setView(null); setF(INITIAL); };

  useEffect(() => { getGenres().then(setGenres).catch(() => {}); }, []);

  useEffect(() => {
    if (f.type === 'fav') return;
    let off = false; setStatus('loading');
    const t = setTimeout(() => {
      getCatalog(f)
        .then(d => { if (!off) { setItems(d); setStatus('ok'); } })
        .catch(e => { if (!off) { setError(e.message); setStatus('error'); } });
    }, 300);
    return () => { off = true; clearTimeout(t); };
  }, [f.query, f.type, f.genre, tick]);

  const isFavTab = f.type === 'fav';
  const shown = useMemo(() => {
    const q = f.query.trim().toLowerCase();
    const base = isFavTab
      ? fav.list.filter(i => (!f.genre || i.genreIds.includes(+f.genre)) && (!q || i.title.toLowerCase().includes(q)))
      : items;
    return [...base].sort(SORT[f.sort]);
  }, [items, fav.list, f, isFavTab]);

  return (
    <>
      <Header query={f.query} onQuery={q => change({ query: q })} onHome={reset} favCount={fav.list.length} favActive={isFavTab} onFav={() => change({ type: isFavTab ? 'all' : 'fav' })} />
      {view ? <MediaDetail item={view} fav={fav} onBack={() => setView(null)} /> : (
        <main>
          <SearchFilters f={f} genres={genres} onChange={change} onReset={reset} />
          <h1 className="title">{f.query ? `Risultati per “${f.query}”` : isFavTab ? 'I tuoi preferiti' : 'Risultati più popolari'}</h1>
          <CatalogGrid items={shown} status={isFavTab ? 'ok' : status} error={error}
            onRetry={() => setTick(t => t + 1)} onOpen={setView} onReset={reset} isFav={fav.has} />
        </main>
      )}
      <Footer />
    </>
  );
}
