import type { PokemonMove, TypeApiResponse } from "../../interfaces/pokemonInterfaces";
import type { EvolutionNode } from "./types";

export const collectEvolutionSpecies = (node?: EvolutionNode): Array<{ name: string; url: string }> => {
  if (!node) return [];
  return [node.species, ...node.evolves_to.flatMap(collectEvolutionSpecies)];
};
export const getIdFromSpeciesUrl = (url: string): number | null => {
  const parts = url.split('/').filter(Boolean);
  const value = Number(parts[parts.length - 1]);
  return Number.isFinite(value) ? value : null;
};

// Multiplie les dégâts reçus de chaque type : une résistance ou une immunité peut annuler une faiblesse
export const computeWeaknesses = (types: TypeApiResponse[]): string[] => {
  const multipliers: Record<string, number> = {};
  const apply = (relations: { name: string }[], factor: number) =>
    relations.forEach(({ name }) => { multipliers[name] = (multipliers[name] ?? 1) * factor; });

  types.forEach(({ damage_relations }) => {
    apply(damage_relations.double_damage_from, 2);
    apply(damage_relations.half_damage_from, 0.5);
    apply(damage_relations.no_damage_from, 0);
  });

  return Object.keys(multipliers).filter((name) => multipliers[name] > 1);
};

// Les textes de PokéAPI contiennent des sauts de page/ligne et des césures issus des jeux
export const cleanFlavorText = (text: string) => text.replace(/\u00ad\s*/g, '').replace(/\s+/g, ' ').trim();

export const processMoves = (rawMoves: PokemonMove[]) => ({
    levelUpMoves : rawMoves
        .map((m) => {
        const levelUpDetails = m.version_group_details.filter((d) => d.move_learn_method.name === 'level-up');
        if (levelUpDetails.length === 0) return null;
        return { name: m.move.name, level: levelUpDetails[levelUpDetails.length - 1].level_learned_at };
        })
        .filter((m): m is { name: string; level: number } => m !== null)
        .sort((a, b) => a.level - b.level),

    tmMoves: rawMoves
        .filter((m) => m.version_group_details.some((d) => d.move_learn_method.name === 'machine'))
        .map((m) => ({ name: m.move.name })),

    eggMoves: rawMoves
        .filter((m) => m.version_group_details.some((d) => d.move_learn_method.name === 'egg'))
        .map((m) => ({ name: m.move.name })),
})