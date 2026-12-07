// fetch ne rejette pas sur les statuts 4xx/5xx : on lève l'erreur pour que SWR la détecte
export const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};
