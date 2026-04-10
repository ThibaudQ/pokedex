import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import useSWR from 'swr';

type TcgCardsProps = {
	pokemonId?: number;
	pokemonName?: string;
	primaryTypeColor?: string;
};

type TcgApiCard = {
	id: string;
	images?: {
		small?: string;
		large?: string;
	};
};

type TcgApiResponse = {
	data: TcgApiCard[];
};

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const TcgCards = ({ pokemonId, pokemonName, primaryTypeColor }: TcgCardsProps) => {
	const [selectedCard, setSelectedCard] = useState<TcgApiCard | null>(null);
	const portalRef = useRef<HTMLElement | null>(null);

	// Créer un container pour le portal quand on appelle la modal. Besoin de portal sinon le bouton retour page précédente passait au dessus de la modal (même avec un z-index modifié). -> Portal qui crée un div#tcg-modal-root dans le body
	useEffect(() => {
		const container = document.createElement('div');
		container.id = 'tcg-modal-root';
		document.body.appendChild(container);
		portalRef.current = container;

		return () => {
			if (portalRef.current && document.body.contains(portalRef.current)) {
				document.body.removeChild(portalRef.current);
			}
		};
	}, []);

	const normalizedName = pokemonName?.trim().toLowerCase();

	const query = normalizedName ? `name:${normalizedName}` : '';
	const requestUrl = query
		? `https://api.pokemontcg.io/v2/cards?q=${encodeURIComponent(query)}` // encordeURLComponent pour gérer les espaces et caractères spéciaux (ex Mr. Mime) -> name:mr.%20mime
		: null;

	const { data, error, isLoading } = useSWR<TcgApiResponse>(requestUrl, fetcher, {
		revalidateOnFocus: false, // Suggéré par l'IA pour ne pas refetch à chaque changement de fenêtre (pour la limite quotidienne de 1000 requêtes)
		dedupingInterval: 60000, // Attend 1 minute avant de refaire un autre appel si les requêtes sont similaires (pour éviter les appels redondants lors de la navigation rapide entre les pokémons)
	});

	if (!normalizedName) {
		return <div className='mt-4 text-sm text-gray-500'>Nom de Pokemon indisponible.</div>;
	}

	if (error) {
		return <div className='mt-4 text-sm text-red-500'>Erreur de chargement des cartes TCG.</div>;
	}

	if (isLoading) {
		return <div className='mt-4 text-sm text-gray-500'>Chargement des cartes TCG...</div>;
	}

	const cards = data?.data ?? [];

	return (
		<>
			<div className='flex flex-col gap-4'>
			<div className='rounded-2xl border border-gray-400 bg-orange-50 p-4 shadow-sm'
			style={{backgroundColor: primaryTypeColor }}>
				<h2 className='text-sm font-bold text-white'>TCG Cards</h2>
				<p className='mt-1 text-xs text-white'>Pokemon: {pokemonName}</p>
				<p className='mt-1 text-xs text-gray-200'>Pokemon ID: {pokemonId ?? 'N/A'}</p>
				<p className='mt-1 text-xs text-gray-200'>Cartes trouvees: {cards.length}</p>
			</div>

			<div
				className='max-h-100 overflow-y-auto rounded-2xl border border-slate-700/70 p-2 pr-1 shadow-[0_10px_20px_rgba(15,23,42,0.2)] '
				style={{
					background: primaryTypeColor 
						? `linear-gradient(135deg, #1c1c1c 0%, ${primaryTypeColor}50 100%)`
						: '#1c1c1c'
				}}
			>
			<div className='grid grid-cols-2 gap-3 p-2'>
				{cards.map((card) => (
					<div
						key={card.id}
						className='rounded-xl border border-amber-200/70 bg-slate-900/25 p-1 transition-all hover:scale-105'
						style={{background: primaryTypeColor}}
					>
						<div
							className='cursor-pointer overflow-hidden rounded-lg bg-white/80 shadow-sm  hover:shadow-lg'
							onClick={() => setSelectedCard(card)}
						>
							{card.images?.small ? (
								<img
									src={card.images.small}
									alt={`Carte ${pokemonName}`}
									className='h-full w-full object-cover'
								/>
							) : (
								<div className='flex h-40 items-center justify-center text-xs text-gray-400'>
									Image indisponible
								</div>
							)}
						</div>
					</div>
				))}
			</div>
			</div>
		</div>

		{/* Modal popup pour afficher l'image en grand */}
		{selectedCard && typeof document !== 'undefined' && createPortal(
			<>
				{/* Overlay */}
				<div
					className='fixed inset-0 bg-black/70 backdrop-blur-sm'
					style={{ zIndex: 9999 }}
					onClick={() => setSelectedCard(null)}
				/>
				
				{/* Image container */}
				<div
					className='fixed inset-0 flex items-center justify-center p-6'
					style={{ zIndex: 9999 }}
					onClick={() => setSelectedCard(null)}
				>
					<div className='relative' onClick={(e) => e.stopPropagation()}>
						{selectedCard.images?.large ? (
							<img src={selectedCard.images.large} alt='Carte TCG agrandi' className='max-h-[85vh] w-auto rounded-lg' />
						) : (
							<div className='flex h-96 w-60 items-center justify-center rounded-lg bg-gray-200 text-gray-500'>
								Image indisponible
							</div>
						)}
						
						{/* Bouton fermer X */}
						<button
							onClick={() => setSelectedCard(null)}
							className='absolute -top-3 -right-3 rounded-full bg-white w-10 h-10 flex items-center justify-center shadow-xl  transition-all hover:scale-110 hover:bg-red-500 text-gray-700 hover:text-white hover:cursor-pointer font-bold text-xl'
							title='Fermer'>
							✕
						</button>
					</div>
				</div>
			</>,
			document.getElementById('tcg-modal-root') || document.body
		)}

		</>
	);
};

export default TcgCards;
