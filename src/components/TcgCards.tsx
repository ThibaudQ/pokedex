type TcgCardsProps = {
	pokemonId?: number;
	pokemonName?: string;
};

const TcgCards = ({ pokemonId }: TcgCardsProps) => {
	return (
		<div className='flex flex-col gap-4'>
			<div className='rounded-2xl border border-orange-200 bg-orange-50 p-4 shadow-sm'>
				<h2 className='text-sm font-bold text-[#181818]'>TCG Cards</h2>
				<p className='mt-2 text-xs text-gray-500'>Pokémon ID: {pokemonId ?? 'N/A'}</p>
                {/* futur call des cartes tcg  */}
			</div>

			<div className='grid grid-cols-2 gap-3 sm:grid-cols-3'>
				<div className='h-40 rounded-2xl border border-dashed border-orange-300 bg-white/70' />
				<div className='h-40 rounded-2xl border border-dashed border-orange-300 bg-white/70' />
				<div className='h-40 rounded-2xl border border-dashed border-orange-300 bg-white/70' />
			</div>
		</div>
	);
};

export default TcgCards;
