import useSWR from 'swr';
import { Link } from 'react-router-dom';
import Frame from './Frame';
import type {PokemonDetails, PokemonCardProps } from '../interfaces/pokemonInterfaces';

const fetcher = (url: string) => fetch(url).then(res => res.json());

const typeColors: Record<string, string> = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

interface PokemonCardPropsWithPage extends PokemonCardProps {
    currentPage?: number;
}

const PokemonCard = ({ id, currentPage = 1 }: PokemonCardPropsWithPage) => {
    const { data: details, error, isLoading } = useSWR<PokemonDetails>(`https://pokeapi.co/api/v2/pokemon/${id}`, fetcher);

    if(error) return <div className='flex items-center justify-center p-5'>Erreur de chargement</div>;
    if (isLoading) return <div className='flex items-center justify-center p-5'>Chargement...</div>; 

    const types = details?.types?.map((t) => t.type.name) || []; 
    const pokemonName = details?.name ? details.name.charAt(0).toUpperCase() + details.name.slice(1) : 'Pokémon';
    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
    const primaryType = types[0];
    const primaryTypeColor = primaryType ? typeColors[primaryType.toLowerCase()] : undefined;

    return (
        <Link to={`/detail/${id}`} state={{ fromPage: currentPage }} className='hover:scale-105 hover:transition-transform duration-300'>
            <Frame grade={id} types={types} pokemonName={pokemonName} primaryTypeColor={primaryTypeColor}>
                <img src={image} alt={pokemonName} className='max-w-40 max-h-40 object-contain' />
            </Frame>
        </Link>
    );
};

export default PokemonCard;
