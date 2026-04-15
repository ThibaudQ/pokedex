import type { PokemonMove } from "../../interfaces/pokemonInterfaces";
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