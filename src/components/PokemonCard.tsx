import useSWR from 'swr';
import { Link } from 'react-router-dom';
import Frame from './Frame';

interface PokemonType {
    type: {
        name: string;
    };
}

interface PokemonDetails {
    name: string;
    types: PokemonType[];
}

interface PokemonCardProps {
    id: number;
}

const fetcher = (url: string) => fetch(url).then(res => res.json()); // Fonction de fetch générique SWR qui retourne les données JSON d'une URL donnée

const PokemonCard = ({ id }: PokemonCardProps) => {
    const { data: details, error, isLoading } = useSWR<PokemonDetails>(`https://pokeapi.co/api/v2/pokemon/${id}`, fetcher); // Fetch tous les pokémons par ID pour récupérer toutes les infos 

    if(error) return <div className='flex items-center justify-center p-5'>Erreur de chargement</div>;
    if (isLoading) return <div className='flex items-center justify-center p-5'>Chargement...</div>; 

    const types = details?.types?.map((t) => t.type.name) || []; 
    const pokemonName = details?.name ? details.name.charAt(0).toUpperCase() + details.name.slice(1) : 'Pokémon';
    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

    return (
        <Link to={`/detail/${id}`} className='hover:scale-105 hover:transition-transform duration-300'>
            <Frame grade={id} types={types}>
                <div className='flex flex-col items-center p-5'>
                    <img src={image} alt={pokemonName} className='max-w-40 max-h-40' />
                    <h1 className='text-xl font-bold' style={{
                        background: "linear-gradient(135deg, #E63946, #F1FAEE)",
                        backgroundClip: "text",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent"
                    }}>
                        {pokemonName}
                    </h1>
                </div>
            </Frame>
        </Link>
    );
};

export default PokemonCard;
