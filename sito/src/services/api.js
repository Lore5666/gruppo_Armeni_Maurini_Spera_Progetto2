
const BASE = 'https://api.themoviedb.org/3';
const KEY = import.meta.env.VITE_TMDB_API_KEY;
export const IMG = 'https://image.tmdb.org/t/p/';

const KIDS = {
  movie: '16|10751',
  tv: '10762|10751|16'
};

const KIDS_IDS = [16, 10751, 10762];

async function api(path, params = {}) {
  if (!KEY) {
    throw new Error(
      'Chiave API mancante: crea il file .env con VITE_TMDB_API_KEY.'
    );
  }

  const url = new URL(BASE + path);

  url.search = new URLSearchParams({
    api_key: KEY,
    language: 'it-IT',
    ...params
  });

  let res;

  try {
    res = await fetch(url);
  } catch {
    throw new Error(
      'Connessione non riuscita. Controlla internet e riprova.'
    );
  }

  if (!res.ok) {
    throw new Error(
      res.status === 401
        ? 'Chiave API non valida.'
        : `Errore del servizio (${res.status}).`
    );
  }

  return res.json();
}

const norm = (r, type) => ({
  id: r.id,
  type: r.media_type || type,
  title: r.title || r.name || 'Senza titolo',
  year: (r.release_date || r.first_air_date || '').slice(0, 4),
  poster: r.poster_path,
  genreIds: r.genre_ids || [],
  popularity: r.popularity || 0,
  vote: r.vote_average || 0,
  backdrop: r.backdrop_path,
  overview: r.overview || '',
});

const isMedia = r =>
  r.media_type === 'movie' || r.media_type === 'tv';
