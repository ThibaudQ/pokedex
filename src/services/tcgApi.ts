const BASE = 'https://api.pokemontcg.io/v2';

export const fetcher = (url: string) => fetch(url).then((res) => res.json());

export const tcgApiUrls = {
  // encodeURIComponent gère les espaces et caractères spéciaux (ex: Mr. Mime → name:mr.%20mime)
  cardsByName: (name: string) => `${BASE}/cards?q=${encodeURIComponent(`name:${name}`)}`,
};

// Options SWR partagées pour respecter la limite quotidienne de 1000 requêtes
export const tcgSwrOptions = {
  revalidateOnFocus: false,
  dedupingInterval: 60000,
};
