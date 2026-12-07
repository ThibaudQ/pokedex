# Pokédex

A responsive Pokédex built with React and TypeScript. Browse and search every Pokémon, then open one to see its stats, evolutions, moves, games and trading cards.

**[Live demo](https://pokedex-xi-umber-84.vercel.app/)**

![Pokédex home page](docs/home.png)

![Pokémon detail page](docs/detail.png)

## Features

- Paginated grid with search by name; the current page is kept in the URL
- Detail page with description, stats, abilities, weaknesses and evolution chain
- Shiny artwork toggle
- Moves grouped by how they are learned (level-up, TM, egg)
- Games each Pokémon appears in, displayed on a Game Boy
- Trading card gallery with zoom

## Tech stack

- React 19 with the React Compiler, TypeScript and Vite
- Tailwind CSS v4
- SWR for data fetching, Zustand to cache Pokémon details
- React Router

## Getting started

```bash
npm install
npm run dev
```

No API key or environment variable is needed.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

## Credits

Data and images come from [PokéAPI](https://pokeapi.co/) and the [Pokémon TCG API](https://pokemontcg.io/).

This is an unofficial, non-commercial fan project. It is not affiliated with Nintendo, Game Freak, Creatures or The Pokémon Company. Pokémon names and images belong to their respective owners.
