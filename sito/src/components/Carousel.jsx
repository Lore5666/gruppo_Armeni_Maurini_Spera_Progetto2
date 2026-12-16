import { useRef } from 'react';
import { IMG } from '../services/api';

export default function Carousel({ title, items, ranked, onOpen, isFav }) {
  const ref = useRef(null);
  const scroll = dir => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.85, behavior: 'smooth' });
  if (!items.length) return null;
  return (
    <section className="rowsec">
      <h2 className="rowtitle">{title}</h2>
      <div className="rowwrap">
        <button className="arrow l" aria-label="Scorri indietro" onClick={() => scroll(-1)}>‹</button>
        <ul className={`track ${ranked ? 'ranked' : ''}`} ref={ref}>
          {items.map((it, k) => {
            const label = ranked ? `${k + 1}. ${it.title}` : it.title;
            return (
              <li key={it.type + it.id}>
                {ranked ? (
                  <button className="tile rank-tile" aria-label={label} onClick={() => onOpen(it)}>
                    <span className="rank" aria-hidden="true">{k + 1}</span>
                    <span className="tile-img poster">
                      {it.poster ? <img src={`${IMG}w342${it.poster}`} alt="" loading="lazy" /> : <span className="noposter">{it.title}</span>}
                    </span>
                  </button>
                ) : (
                  <button className="tile" aria-label={label} onClick={() => onOpen(it)}>
                    <span className="tile-img">
                      {it.backdrop || it.poster
                        ? <img src={`${IMG}${it.backdrop ? 'w500' + it.backdrop : 'w342' + it.poster}`} alt="" loading="lazy" />
                        : <span className="noposter">Immagine non disponibile</span>}
                      <span className={`badge ${it.type}`}>{it.type === 'movie' ? 'Film' : 'Serie TV'}</span>
                      {isFav(it) && <span className="heart" aria-label="Nei preferiti">♥</span>}
                      <span className="tile-cap">{it.title}{it.year ? ` · ${it.year}` : ''}</span>
                    </span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        <button className="arrow r" aria-label="Scorri avanti" onClick={() => scroll(1)}>›</button>
      </div>
    </section>
  );
}
