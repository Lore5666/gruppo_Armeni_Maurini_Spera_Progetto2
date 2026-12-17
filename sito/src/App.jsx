import { useEffect, useMemo, useState } from 'react';
import { getCatalog, getGenres, getHome, getRandom } from './services/api';
import { useFavorites } from './services/favorites';
import Header from './components/Header';
import SearchFilters from './components/SearchFilters';
import CatalogGrid from './components/CatalogGrid';
import HomeView from './components/HomeView';
import MediaDetail from './components/MediaDetail';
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
  const [home, setHome] = useState({ data: null, status: 'loading', error: '' });
  const [tick, setTick] = useState(0);
  const [rnd, setRnd] = useState({ busy: false, error: '' });
  const fav = useFavorites();
  const isHome = !f.query && f.type === 'all' && !f.genre;
  const isFavTab = f.type === 'fav';
  const change = p => { if (isHome) window.scrollTo({ top: 0 }); setView(null); setF(o => ({ ...o, ...p })); };
  const reset = () => { setView(null); setF(INITIAL); };

  useEffect(() => { getGenres().then(setGenres).catch(() => {}); }, []);

  useEffect(() => {
    if (!isHome || home.data) return;
    let off = false; setHome(h => ({ ...h, status: 'loading' }));
    getHome()
      .then(d => { if (!off) setHome({ data: d, status: 'ok', error: '' }); })
      .catch(e => { if (!off) setHome({ data: null, status: 'error', error: e.message }); });
    return () => { off = true; };
  }, [isHome, tick, home.data]);

  useEffect(() => {
    if (isHome || isFavTab) return;
    let off = false; setStatus('loading');
    const t = setTimeout(() => {
      getCatalog(f)
        .then(d => { if (!off) { setItems(d); setStatus('ok'); } })
        .catch(e => { if (!off) { setError(e.message); setStatus('error'); } });
    }, 300);
    return () => { off = true; clearTimeout(t); };
  }, [f.query, f.type, f.genre, isHome, tick]);

  const shown = useMemo(() => {
    const q = f.query.trim().toLowerCase();
    const base = isFavTab
      ? fav.list.filter(i => (!f.genre || i.genreIds.includes(+f.genre)) && (!q || i.title.toLowerCase().includes(q)))
      : items;
    return [...base].sort(SORT[f.sort]);
  }, [items, fav.list, f, isFavTab]);

  const retry = () => setTick(t => t + 1);

  const surprise = async () => {
    setRnd({ busy: true, error: '' });
    try {
      const it = await getRandom({ type: f.type, genre: f.genre });
      window.scrollTo({ top: 0 });
      setView(it);
      setRnd({ busy: false, error: '' });
    } catch (e) {
      setRnd({ busy: false, error: e.message });
      setTimeout(() => setRnd(r => ({ ...r, error: '' })), 4000);
    }
  };

  return (
    <>
      <Header query={f.query} onQuery={q => change({ query: q })} onHome={reset} favCount={fav.list.length} favActive={isFavTab} onFav={() => change({ type: isFavTab ? 'all' : 'fav' })} onRandom={surprise} randomBusy={rnd.busy} />
      {rnd.error && <div className="toast" role="alert">{rnd.error}</div>}
      {view ? <MediaDetail item={view} fav={fav} onBack={() => setView(null)} /> : (
        <>
          {isHome ? (
            <>
              <HomeView home={home} onRetry={retry} onOpen={setView} isFav={fav.has} />
              <section className="top below">
                <h2 className="rowtitle">Esplora per categoria</h2>
                <SearchFilters f={f} genres={genres} onChange={change} onReset={reset} />
              </section>
            </>
          ) : (
            <>
              <section className="top"><SearchFilters f={f} genres={genres} onChange={change} onReset={reset} /></section>
              <main>
                <h1 className="title">{f.query ? `Risultati per “${f.query}”` : isFavTab ? 'I tuoi preferiti' : 'Risultati più popolari'}</h1>
                <CatalogGrid items={shown} status={isFavTab ? 'ok' : status} error={error}
                  onRetry={retry} onOpen={setView} onReset={reset} isFav={fav.has} />
              </main>
            </>
          )}
        </>
      )}
      <Footer />
    </>
  );
}