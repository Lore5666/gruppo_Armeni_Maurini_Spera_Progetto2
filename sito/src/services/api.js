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

/* Funzione getGenres(): recupera i generi di film e serie TV,
   li unisce ed elimina eventuali duplicati. */
export async function getGenres() {
  const [m, t] = await Promise.all([
    api('/genre/movie/list'),
    api('/genre/tv/list')
  ]);

  const map = new Map();

  [...m.genres, ...t.genres].forEach(g =>
    map.set(g.id, g.name)
  );

  return [...map]
    .map(([id, name]) => ({ id, name }))
    .sort((a, b) => a.name.localeCompare(b.name, 'it'));
}

/* Funzione getCatalog(): recupera film e serie TV dal catalogo TMDB,
   gestendo la ricerca per titolo, i filtri per genere e tipologia
   e la categoria dei contenuti per bambini. */
export async function getCatalog({ query, type, genre }) {
  if (query) {
    const d = await api('/search/multi', {
      query,
      include_adult: 'false'
    });

    return d.results
      .filter(isMedia)
      .map(r => norm(r))
      .filter(i =>
        (type === 'all' || type === 'kids' || i.type === type) &&
        (!genre || i.genreIds.includes(+genre)) &&
        (type !== 'kids' ||
          i.genreIds.some(g => KIDS_IDS.includes(g)))
      );
  }

  if (type === 'all' && !genre) {
    const d = await api('/trending/all/week');

    return d.results
      .filter(isMedia)
      .map(r => norm(r));
  }

  const kinds =
    type === 'movie' || type === 'tv'
      ? [type]
      : ['movie', 'tv'];

  const lists = await Promise.all(
    kinds.map(async k => {
      const p = {
        sort_by: 'popularity.desc',
        include_adult: 'false'
      };

      if (type === 'kids') {
        p.with_genres = genre
          ? `${genre},${k === 'movie' ? 10751 : 10762}`
          : KIDS[k];
      } else if (genre) {
        p.with_genres = genre;
      }

      const d = await api(`/discover/${k}`, p);

      return d.results.map(r => norm(r, k));
    })
  );

  return lists.flat();
}

/* Funzione getDetail(): recupera la scheda completa di un film o di una serie TV
   (generi, durata, cast, regia/ideatori, trailer) con una sola chiamata. */
export async function getDetail(type, id) {
  const d = await api(`/${type}/${id}`, {
    append_to_response: 'credits,videos',
    include_video_language: 'it,en,null'
  });

  const vids = (d.videos?.results || []).filter(v => v.site === 'YouTube');
  const tr = vids.find(v => v.type === 'Trailer') || vids[0];

  let overviewEn = '';
  if (!d.overview) {
    try {
      overviewEn = (await api(`/${type}/${id}`, { language: 'en-US' })).overview || '';
    } catch {
      /* la trama in inglese è facoltativa */
    }
  }

  return {
    ...norm(d, type),
    genreIds: (d.genres || []).map(g => g.id),
    genres: (d.genres || []).map(g => g.name),
    overview: d.overview,
    overviewEn,
    tagline: d.tagline,
    original: d.original_title || d.original_name,
    runtime: d.runtime || (d.episode_run_time || [])[0],
    seasons: d.number_of_seasons,
    status: d.status,
    cast: (d.credits?.cast || []).slice(0, 12).map(c => ({
      id: c.id,
      name: c.name,
      role: c.character,
      photo: c.profile_path
    })),
    creators:
      type === 'tv'
        ? (d.created_by || []).map(c => c.name)
        : (d.credits?.crew || [])
            .filter(c => c.job === 'Director')
            .map(c => c.name),
    trailer: tr ? `https://www.youtube.com/watch?v=${tr.key}` : null,
  };
}

/* Funzione list(): recupera una lista di film o serie TV
   e converte i risultati nel formato utilizzato dall'applicazione. */
const list = (path, kind, params) =>
  api(path, params).then(d =>
    d.results
      .filter(r => kind || isMedia(r))
      .map(r => norm(r, kind))
  );

/* Funzione getHome(): recupera i contenuti principali della homepage,
   organizzandoli in diverse sezioni come tendenze, film, serie TV,
   contenuti per bambini e prossime uscite. */
export async function getHome() {
  const [week, day, movies, shows, kids, soon] = await Promise.all([
    list('/trending/all/week'),
    list('/trending/all/day'),
    list('/movie/popular', 'movie'),
    list('/tv/popular', 'tv'),
    list('/discover/movie', 'movie', {
      with_genres: '16|10751',
      sort_by: 'popularity.desc',
      include_adult: 'false'
    }),
    list('/movie/upcoming', 'movie', {
      region: 'IT'
    }),
  ]);

  return {
    hero: week.filter(i => i.backdrop).slice(0, 5),

    rows: [
      {
        key: 'week',
        title: 'I titoli del momento',
        items: week
      },
      {
        key: 'top',
        title: 'Top 10 titoli di oggi',
        items: day.slice(0, 10),
        ranked: true
      },
      {
        key: 'movies',
        title: 'Film popolari',
        items: movies
      },
      {
        key: 'tv',
        title: 'Serie TV popolari',
        items: shows
      },
      {
        key: 'kids',
        title: 'Per i più piccoli',
        items: kids
      },
      {
        key: 'soon',
        title: 'In arrivo',
        items: soon
      },
    ],
  };
}

/* Funzione getRandom(): sceglie un film o una serie TV a caso tra i titoli
   popolari, rispettando tipologia e genere selezionati nei filtri. */
const pick = a => a[Math.floor(Math.random() * a.length)];

export async function getRandom({ type = 'all', genre = '' } = {}) {
  const k = type === 'movie' || type === 'tv' ? type : pick(['movie', 'tv']);

  const p = {
    sort_by: 'popularity.desc',
    include_adult: 'false',
    'vote_count.gte': '200'
  };

  if (type === 'kids') {
    p.with_genres = genre
      ? `${genre},${k === 'movie' ? 10751 : 10762}`
      : KIDS[k];
  } else if (genre) {
    p.with_genres = genre;
  }

  const fetchPage = page => api(`/discover/${k}`, { ...p, page });

  let d = await fetchPage(1 + Math.floor(Math.random() * 20));

  // meno di 20 pagine per questa combinazione di filtri
  if (!d.results.length) d = await fetchPage(1);

  const res = d.results.filter(r => r.poster_path);

  if (!res.length) {
    throw new Error('Nessun titolo trovato con questi filtri.');
  }

  return norm(pick(res), k);
}