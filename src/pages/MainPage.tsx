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
    const [searchTerm, setSearchTerm] = useState('');
    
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
        name: p.name,
    })) || [];

    const pokemonsPerPage = 15;
    const pageFromUrl = parseInt(searchParams.get('page') || '1', 10);
    const [currentPage, setCurrentPageState] = useState(pageFromUrl);

    const setCurrentPage = (page: number | ((prev: number) => number)) => {
        const newPage = typeof page === 'function' ? page(currentPage) : page;
        setCurrentPageState(newPage);
        setSearchParams({ page: String(newPage) });
    };

    const normalizedSearch = searchTerm.trim().toLowerCase();
    const filteredPokemons = normalizedSearch
        ? pokemons.filter((pokemon: { id: number; name: string }) => pokemon.name.toLowerCase().includes(normalizedSearch))
        : pokemons;

    const totalPages = Math.max(1, Math.ceil(filteredPokemons.length / pokemonsPerPage));
    const startIndex = (currentPage - 1) * pokemonsPerPage;
    const currentPokemons = filteredPokemons.slice(startIndex, startIndex + pokemonsPerPage);

    if (error) return <div className='flex items-center justify-center p-5'>Erreur de chargement des pokémons</div>;
    if (isLoading) return <div className='flex items-center justify-center p-5'>Chargement des pokémons...</div>;

    const renderPaginationButtons = () => {
        const pagesToShow = 5;
        const startPage = Math.max(1, currentPage - Math.floor(pagesToShow / 2)); // Afficher la currentPage au centre quand on avance dans les pages
        const endPage = Math.min(totalPages, startPage + pagesToShow - 1); // Afficher au maximum 5 pages, en s'assurant de ne pas dépasser totalPages
        const pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i); // Générer les numéros de pages à afficher dans un tableau [1, 2, 3, 4, 5] ou [6, 7, 8, 9, 10] etc.

        return (
            <div className='flex items-center justify-center gap-2 py-4 relative z-20'>
                {/* Flèche gauche */}
                <button
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className='p-2 rounded-full text-white disabled:opacity-40 disabled:cursor-not-allowed hover:scale-110 transition-transform'
                    style={{ backgroundColor: currentPage === 1 ? '#cccccc' : '#E63946' }}
                    aria-label="Page précédente"
                >
                    <svg
                        viewBox='0 0 24 24'
                        className='w-5 h-5'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2.5'
                    >
                        <path d='M15 18l-6-6 6-6' />
                    </svg>
                </button>

                {/* Numéros de pages */}
                <div className='flex gap-1'>
                    {pages.map((page) => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`w-8 h-8 rounded font-bold text-sm transition-all ${
                                page === currentPage
                                    ? 'text-white'
                                    : 'text-gray-700 hover:bg-[#E63946] hover:text-white'
                            }`}
                            style={{
                                backgroundColor: page === currentPage ? '#E63946' : 'transparent'
                            }}
                        >
                            {page}
                        </button>
                    ))}
                </div>

                {/* Flèche droite */}
                <button
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className='p-2 rounded-full text-white disabled:opacity-40 disabled:cursor-not-allowed hover:scale-110 transition-transform'
                    style={{ backgroundColor: currentPage === totalPages ? '#cccccc' : '#E63946' }}
                    aria-label="Page suivante"
                >
                    <svg
                        viewBox='0 0 24 24'
                        className='w-5 h-5'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2.5'
                    >
                        <path d='M9 18l6-6-6-6' />
                    </svg>
                </button>
            </div>
        );
    };

    

    return (
        
        <div className='min-h-screen flex flex-col relative' style={{ background: "linear-gradient(135deg, #E63946, #F1FAEE)" }}>
            <PokeBallBgLarge />
            <header className='relative'>
                <Navbar
                    onSearch={(query) => {
                        setSearchTerm(query);
                        setCurrentPage(1);
                    }}
                />
            </header>
            <div className=''>
                {renderPaginationButtons()}
            </div>
            <div className='relative mt-5 font-title'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 p-10 gap-8'>
                    {currentPokemons.map((pokemon: { id: number; name: string }) => (
                        <PokemonCard key={pokemon.id} id={pokemon.id} currentPage={currentPage} />
                    ))}
                </div>

                {currentPokemons.length === 0 && (
                    <div className='flex items-center justify-center p-5 text-white font-semibold'>
                        No Pokemon found for "{searchTerm}".
                    </div>
                )}

                <div className=''>
                    {renderPaginationButtons()}
                </div>
            </div>
            <footer className='relative'><Footer /></footer>
        </div>
    );
}


export default MainPage