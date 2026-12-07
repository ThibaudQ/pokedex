import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useSWR from 'swr';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import PokeBallBgLarge from '../../assets/PokeBallBgLarge';
import PokemonCard from '../../components/PokemonCard';
import PaginationControls from './components/PaginationControls';
import { fetcher, pokeApiUrls } from '../../services/pokeApi';
import { POKEMONS_PER_PAGE, POKEMON_FETCH_LIMIT } from './constants';

const MainPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchTerm, setSearchTerm] = useState('');

    const { data: pokemonResults, isLoading, error } = useSWR(
        pokeApiUrls.pokemonList(POKEMON_FETCH_LIMIT),
        fetcher
    );

    if (error) return <div className='flex items-center justify-center p-5'>Erreur de chargement des pokémons</div>;
    if (isLoading) return <div className='flex items-center justify-center p-5'>Chargement des pokémons...</div>;

    const extractIdFromUrl = (url: string): number => {
        const parts = url.split('/').filter(Boolean);
        return Number(parts[parts.length - 1]) || 0;
    };

    const pokemons = pokemonResults?.results?.map((p: { url: string; name: string }) => ({
        id: extractIdFromUrl(p.url),
        name: p.name,
    })) || [];

    const normalizedSearch = searchTerm.trim().toLowerCase();
    const filteredPokemons = normalizedSearch
        ? pokemons.filter((pokemon: { id: number; name: string }) => pokemon.name.toLowerCase().includes(normalizedSearch))
        : pokemons;

    const totalPages = Math.max(1, Math.ceil(filteredPokemons.length / POKEMONS_PER_PAGE));
    // L'URL est la source de vérité ; une page invalide est ramenée entre 1 et totalPages
    const requestedPage = parseInt(searchParams.get('page') ?? '1', 10) || 1;
    const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);
    const setCurrentPage = (page: number | ((prev: number) => number)) => {
        const newPage = typeof page === 'function' ? page(currentPage) : page;
        setSearchParams({ page: String(newPage) });
    };

    const startIndex = (currentPage - 1) * POKEMONS_PER_PAGE;
    const currentPokemons = filteredPokemons.slice(startIndex, startIndex + POKEMONS_PER_PAGE);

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

            <PaginationControls currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />

            <div className='relative mt-5 font-title'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-5 p-10 gap-8'>
                    {currentPokemons.map((pokemon: { id: number; name: string }) => (
                        <PokemonCard key={pokemon.id} id={pokemon.id} currentPage={currentPage} />
                    ))}
                </div>

                {currentPokemons.length === 0 && (
                    <div className='flex items-center justify-center p-5 text-white font-semibold'>
                        No Pokemon found for "{searchTerm}".
                    </div>
                )}

                <PaginationControls currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            </div>

            <footer className='relative'><Footer /></footer>
        </div>
    );
};

export default MainPage;
