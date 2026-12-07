
const Footer = () =>{
  return (
    <footer className="w-full mt-auto p-6 text-center text-sm text-[#1D3557]">
      <p>© {new Date().getFullYear()} Pokédex</p>
      <p className="opacity-70">Powered by PokéAPI & PokemonTCG API</p>
      <p className="opacity-70">Unofficial fan project, not affiliated with Nintendo, Game Freak, Creatures or The Pokémon Company.</p>
    </footer>
  );
}

export default Footer 