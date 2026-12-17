
import { useState } from 'react';

// Chiave utilizzata per salvare i preferiti nel localStorage
const KEY = 'mediahub:preferiti';

// Funzione load(): recupera i preferiti salvati nel browser
const load = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};

/* Hook useFavorites(): gestisce la lista dei preferiti,
   permettendo di aggiungere, rimuovere e verificare i contenuti. */
export function useFavorites() {
  const [list, setList] = useState(load);

  // Funzione has(): controlla se un contenuto è già nei preferiti
  const has = i =>
    list.some(x => x.id === i.id && x.type === i.type);

  // Funzione toggle(): aggiunge o rimuove un contenuto dai preferiti
  const toggle = i => {
    const slim = {
      id: i.id,
      type: i.type,
      title: i.title,
      year: i.year,
      poster: i.poster,
      genreIds: i.genreIds,
      popularity: i.popularity,
      vote: i.vote
    };

    const next = has(i)
      ? list.filter(x => !(x.id === i.id && x.type === i.type))
      : [...list, slim];

    setList(next);

    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* Storage non disponibile */
    }
  };

  return { list, has, toggle };
}
