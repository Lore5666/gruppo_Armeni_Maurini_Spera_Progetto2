import Hero from './Hero';
import Carousel from './Carousel';

export default function HomeView({ home, onRetry, onOpen, isFav }) {
  if (home.status === 'loading') return (
    <div className="home" aria-busy="true">
      <div className="skeleton hero-skel" />
      <section className="rowsec"><ul className="track">{Array.from({ length: 6 }, (_, i) => <li key={i}><div className="skeleton tile-skel" /></li>)}</ul></section>
    </div>
  );
  if (home.status === 'error') return (
    <div className="state" role="alert"><p>{home.error}</p><button onClick={onRetry}>Riprova</button></div>
  );
  const { hero, rows } = home.data;
  return (
    <div className="home">
      {hero.length > 0 && <Hero items={hero} onOpen={onOpen} />}
      {rows.map(r => <Carousel key={r.key} title={r.title} items={r.items} ranked={r.ranked} onOpen={onOpen} isFav={isFav} />)}
    </div>
  );
}
