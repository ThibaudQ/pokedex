import useSWR from 'swr';
import { Link } from 'react-router-dom';
import Frame from './Frame';
import type {PokemonDetails, PokemonCardProps } from '../interfaces/pokemonInterfaces';
import { getTypeColor } from '../utils/typeColors';
import { fetcher, pokeApiUrls } from '../services/pokeApi';

interface PokemonCardPropsWithPage extends PokemonCardProps {
    currentPage?: number;
}

const PokemonCard = ({ id, currentPage = 1 }: PokemonCardPropsWithPage) => {
    const { data: details, error, isLoading } = useSWR<PokemonDetails>(pokeApiUrls.pokemon(id), fetcher);

    if(error) return <div className='flex items-center justify-center p-5'>Erreur de chargement</div>;
    if (isLoading) return <div className='flex items-center justify-center p-5'>Chargement...</div>; 

    const types = details?.types?.map((t) => t.type.name) || []; 
    const pokemonName = details?.name ? details.name.charAt(0).toUpperCase() + details.name.slice(1) : 'Pokémon';
    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
    const primaryType = types[0];
    const primaryTypeColor = primaryType ? getTypeColor(primaryType) : undefined;

    return (
        <Link to={`/detail/${id}`} state={{ fromPage: currentPage }} className='hover:scale-105 hover:transition-transform duration-300'>
            <Frame grade={id} types={types} pokemonName={pokemonName} primaryTypeColor={primaryTypeColor}>
                <img src={image} alt={pokemonName} className='max-w-40 max-h-40 object-contain' />
            </Frame>
        </Link>
    );
};

export default PokemonCard;
