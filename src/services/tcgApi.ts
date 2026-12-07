const BASE = 'https://api.pokemontcg.io/v2';

const MAX_ATTEMPTS = 5;

// L'API TCG renvoie régulièrement des 500/502 passagers : on réessaie avant d'afficher une erreur.
// Les 502 n'ont pas d'en-tête CORS : fetch rejette au lieu de renvoyer une réponse, d'où le catch.
// Les 4xx (dont 429, quota dépassé) ne sont pas réessayés.
export const fetcher = async (url: string) => {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url).catch(() => null);
    if (res?.ok) return res.json();
    if ((res && res.status < 500) || attempt === MAX_ATTEMPTS) {
      throw new Error(res ? `HTTP ${res.status}` : 'Network error');
    }
    await new Promise((resolve) => setTimeout(resolve, 400 * attempt));
  }
};

export const tcgApiUrls = {
  // Recherche par numéro : les noms PokéAPI (mr-mime, deoxys-normal...) diffèrent de ceux des cartes
  cardsByPokedexNumber: (pokedexNumber: number) => `${BASE}/cards?q=${encodeURIComponent(`nationalPokedexNumbers:${pokedexNumber}`)}`,
};

// Options SWR partagées pour respecter la limite quotidienne de 1000 requêtes
export const tcgSwrOptions = {
  revalidateOnFocus: false,
  dedupingInterval: 60000,
  errorRetryCount: 2,
};
