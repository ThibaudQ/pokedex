import '../styles/MainPage.css'
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PokeBallBgLarge from '../assets/PokeBallBgLarge';
import PokemonCard from '../components/PokemonCard';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then(res => res.json());

const MainPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    
    const { data: pokemonResults, isLoading, error } = useSWR(
        'https://pokeapi.co/api/v2/pokemon?limit=2000',
        fetcher
    );

    const extractIdFromUrl = (url: string): number => {
        const parts = url.split('/').filter(Boolean);
        return Number(parts[parts.length - 1]) || 0;
    };

    const pokemons = pokemonResults?.results?.map((p: { url: string; name: string; }) => ({
        id: extractIdFromUrl(p.url),
    })) || [];

    const pokemonsPerPage = 15;
    const pageFromUrl = parseInt(searchParams.get('page') || '1', 10);
    const [currentPage, setCurrentPageState] = useState(pageFromUrl);

    const setCurrentPage = (page: number | ((prev: number) => number)) => {
        const newPage = typeof page === 'function' ? page(currentPage) : page;
        setCurrentPageState(newPage);
        setSearchParams({ page: String(newPage) });
    };

    const totalPages = Math.ceil(pokemons.length / pokemonsPerPage);
    const startIndex = (currentPage - 1) * pokemonsPerPage;
    const currentPokemons = pokemons.slice(startIndex, startIndex + pokemonsPerPage);

    if (error) return <div className='flex items-center justify-center p-5'>Erreur de chargement des pokémons</div>;
    if (isLoading) return <div className='flex items-center justify-center p-5'>Chargement des pokémons...</div>;

    const renderPaginationButtons = () => (
        <div className='flex items-center justify-center gap-4 py-4 relative z-20'>
            <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className='rounded-full px-5 py-2 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40 hover:scale-110 transition-transform'
                style={{ background: 'linear-gradient(135deg, #E63946, #F1FAEE)' }}
            >
                Précédent
            </button>

            <span className='text-sm font-bold text-[#181818]'>
                Page {currentPage} / {totalPages}
            </span>

            <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className='rounded-full px-5 py-2 font-bold text-white disabled:cursor-not-allowed disabled:opacity-40 hover:scale-110 transition-transform'
                style={{ background: 'linear-gradient(135deg, #E63946, #F1FAEE)' }}
            >
                Suivant
            </button>
        </div>
    );

    

    return (
        
        <div className='min-h-screen flex flex-col relative' style={{ background: "linear-gradient(135deg, #E63946, #F1FAEE)" }}>
            <PokeBallBgLarge />
            <header className='relative'><Navbar /></header>
            <div className=''>
                {renderPaginationButtons()}
            </div>
            <div className='relative mt-5 font-title'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 p-10 gap-8'>
                    {currentPokemons.map((pokemon: { id: number }) => (
                        <PokemonCard key={pokemon.id} id={pokemon.id} currentPage={currentPage} />
                    ))}
                </div>

                <div className=''>
                    {renderPaginationButtons()}
                </div>
            </div>
            <footer className='relative'><Footer /></footer>
        </div>
    );
}


export default MainPage