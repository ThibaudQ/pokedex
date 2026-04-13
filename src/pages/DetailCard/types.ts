export type EvolutionNode = {
  species: { name: string; url: string };
  evolves_to: EvolutionNode[];
};

export type EvolutionItem = {
  id: number | null;
  name: string;
  image: string;
};
