import '../styles/MainPage.css'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PokeBallBgLarge from '../assets/PokeBallBgLarge';
import PokemonCard from '../components/PokemonCard';

const MainPage = () => {
    const pokemons = Array.from({ length: 151 }, (_, i) => ({ id: i + 1 }));  //Pour ne pas refaire de fetch ici, tableau de 151 pokemons pour afficher les cartes

    

    return (
        
        <div className='min-h-screen flex flex-col relative' style={{ background: "linear-gradient(135deg, #E63946, #F1FAEE)" }}>
            <PokeBallBgLarge />
            <header className='relative'><Navbar /></header>
            <div className='relative mt-5 font-title'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 p-10 gap-8'>
                    {pokemons.map((pokemon) => (
                        <PokemonCard key={pokemon.id} id={pokemon.id} />
                    ))}
                </div>
            </div>
            <footer className='relative'><Footer /></footer>
        </div>
    );
}


export default MainPage