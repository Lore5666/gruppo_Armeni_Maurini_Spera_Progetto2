import { useEffect, useState } from 'react';
import { getDetail, IMG } from '../services/api';
import { Poster } from './MediaCard';

export default function MediaDetail({ item, fav, onBack }) {
  const [d, setD] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let off = false; setStatus('loading');
    getDetail(item.type, item.id)
      .then(r => { if (!off) { setD(r); setStatus('ok'); } })
      .catch(e => { if (!off) { setError(e.message); setStatus('error'); } });
    return () => { off = true; };
  }, [item.id, item.type, tick]);

  const back = <button className="ghost backbtn" onClick={onBack}>← Torna indietro</button>;
  if (status === 'loading') return <main className="detail">{back}<p className="state" aria-busy="true">Caricamento della scheda…</p></main>;
  if (status === 'error') return (
    <main className="detail">{back}<div className="state" role="alert"><p>{error}</p><button onClick={() => setTick(t => t + 1)}>Riprova</button></div></main>
  );
  const saved = fav.has(d);
  const meta = [d.vote ? `★ ${d.vote.toFixed(1)}/10` : null, d.type === 'movie' ? 'Film' : 'Serie TV', d.year,
    d.genres.join(', '), d.runtime ? `${d.runtime} min` : null].filter(Boolean).join(' · ');
  return (
    <main className="detail">
      {back}
      <div className="detail-top">
        <div className="big"><Poster path={d.poster} title={d.title} size="w500" /></div>
        <div>
          <h1>{d.title}</h1>
          {d.tagline && <p className="tagline">{d.tagline}</p>}
          <p className="meta">{meta}</p>
          <h2>Trama</h2>
          {d.overview
            ? <p className="plot">{d.overview}</p>
            : <>
                <p className="note">Trama non disponibile in italiano.</p>
                {d.overviewEn && <p className="plot" lang="en">{d.overviewEn}</p>}
              </>}
          <h2>Autori</h2>
          {d.cast.length ? (
            <ul className="cast">{d.cast.map(c => (
              <li key={c.id}>
                {c.photo ? <img src={`${IMG}w185${c.photo}`} alt="" loading="lazy" /> : <div className="noposter sm" />}
                <strong>{c.name}</strong><span>{c.role || 'Ruolo n.d.'}</span>
              </li>))}</ul>
          ) : <p className="note">Cast non disponibile.</p>}
          <h2>Dettagli</h2>
          <dl className="facts">
            <dt>{d.type === 'tv' ? 'Ideatori' : 'Regia'}</dt><dd>{d.creators.join(', ') || 'n.d.'}</dd>
            <dt>Titolo originale</dt><dd>{d.original || 'n.d.'}</dd>
            {d.type === 'tv' && <><dt>Stagioni</dt><dd>{d.seasons ?? 'n.d.'}</dd></>}
            <dt>Stato</dt><dd>{d.status || 'n.d.'}</dd>
          </dl>
          <div className="actions">
            {d.trailer
              ? <a className="btn" href={d.trailer} target="_blank" rel="noreferrer">▶ Guarda trailer</a>
              : <span className="note">Trailer non disponibile per questo titolo.</span>}
            <button className={saved ? 'on' : ''} onClick={() => fav.toggle(d)}>{saved ? '♥ Nei preferiti' : '+ Preferiti'}</button>
          </div>
        </div>
      </div>
    </main>
  );
}
