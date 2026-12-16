import { IMG } from '../services/api';

export function Poster({ path, title, size = 'w342' }) {
  return path
    ? <img src={`${IMG}${size}${path}`} alt={`Locandina di ${title}`} loading="lazy" />
    : <div className="noposter">Locandina non disponibile</div>;
}

export default function MediaCard({ item: i, onOpen, favorite }) {
  return (
    <button className="card" onClick={() => onOpen(i)}>
      <div className="thumb">
        <Poster path={i.poster} title={i.title} />
        <span className={`badge ${i.type}`}>{i.type === 'movie' ? 'Film' : 'Serie TV'}</span>
        {favorite && <span className="heart" aria-label="Nei preferiti">♥</span>}
      </div>
      <strong>{i.title}</strong>
      <span className="meta">{i.year || 'Anno n.d.'} · {i.type === 'movie' ? 'Film' : 'Serie TV'}</span>
    </button>
  );
}
