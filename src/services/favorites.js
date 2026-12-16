import { useState } from 'react';
const KEY = 'mediahub:preferiti';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };

export function useFavorites() {
  const [list, setList] = useState(load);
  const has = i => list.some(x => x.id === i.id && x.type === i.type);
  const toggle = i => {
    const slim = { id: i.id, type: i.type, title: i.title, year: i.year, poster: i.poster, genreIds: i.genreIds, popularity: i.popularity, vote: i.vote };
    const next = has(i) ? list.filter(x => !(x.id === i.id && x.type === i.type)) : [...list, slim];
    setList(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage non disponibile */ }
  };
  return { list, has, toggle };
}
