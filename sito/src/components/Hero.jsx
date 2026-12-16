import { useEffect, useState } from 'react';
import { getDetail, IMG } from '../services/api';

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function Hero({ items, onOpen }) {
  const [i, setI] = useState(0);
  const [trailer, setTrailer] = useState(null);
  const cur = items[i];

  useEffect(() => {
    if (items.length < 2 || reduce()) return;
    const t = setTimeout(() => setI(x => (x + 1) % items.length), 9000);
    return () => clearTimeout(t);
  }, [i, items.length]);

  useEffect(() => {
    let off = false; setTrailer(null);
    getDetail(cur.type, cur.id).then(d => { if (!off) setTrailer(d.trailer); }).catch(() => {});
    return () => { off = true; };
  }, [cur.id, cur.type]);

  return (
    <section className="hero" aria-label="In evidenza">
      {items.map((it, k) => (
        <img key={it.type + it.id} className={`hero-bg ${k === i ? 'on' : ''}`} src={`${IMG}w1280${it.backdrop}`} alt="" loading={k === 0 ? 'eager' : 'lazy'} />
      ))}
      <div className="hero-shade" />
      <div className="hero-body">
        <span className={`badge static ${cur.type}`}>{cur.type === 'movie' ? 'Film' : 'Serie TV'}</span>
        <h2 className="hero-title">{cur.title}</h2>
        <p className="hero-meta">{[cur.year, cur.vote ? `★ ${cur.vote.toFixed(1)}` : null].filter(Boolean).join(' · ')}</p>
        <p className="hero-text">{cur.overview || 'Trama non disponibile in italiano.'}</p>
        <div className="hero-actions">
          {trailer && <a className="btn" href={trailer} target="_blank" rel="noreferrer">▶ Guarda trailer</a>}
          <button className="glass" onClick={() => onOpen(cur)}>ⓘ Altre info</button>
        </div>
      </div>
      <div className="dots" role="group" aria-label="Titoli in evidenza">
        {items.map((it, k) => (
          <button key={it.type + it.id} className={k === i ? 'on' : ''} aria-label={`Mostra ${it.title}`} aria-pressed={k === i} onClick={() => setI(k)} />
        ))}
      </div>
    </section>
  );
}
