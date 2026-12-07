const BASE = 'https://api.pokemontcg.io/v2';

const MAX_ATTEMPTS = 4;

// L'API TCG renvoie régulièrement des 500 passagers : on réessaie avant d'afficher une erreur.
// Les 4xx (dont 429, quota dépassé) ne sont pas réessayés.
export const fetcher = async (url: string) => {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url);
    if (res.ok) return res.json();
    if (res.status < 500 || attempt === MAX_ATTEMPTS) throw new Error(`HTTP ${res.status}`);
    await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
  }
};

export const tcgApiUrls = {
  // encodeURIComponent gère les espaces et caractères spéciaux (ex: Mr. Mime → name:mr.%20mime)
  cardsByName: (name: string) => `${BASE}/cards?q=${encodeURIComponent(`name:${name}`)}`,
};

// Options SWR partagées pour respecter la limite quotidienne de 1000 requêtes
export const tcgSwrOptions = {
  revalidateOnFocus: false,
  dedupingInterval: 60000,
  errorRetryCount: 2,
};
