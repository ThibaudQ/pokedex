
const Footer = () =>{
  return (
    <footer className="w-full mt-auto p-6 text-center text-sm text-[#1D3557]">
      <p>© {new Date().getFullYear()} Pokédex</p>
      <p className="opacity-70">Powered by PokéAPI</p>     
    </footer>
  );
}

export default Footer 