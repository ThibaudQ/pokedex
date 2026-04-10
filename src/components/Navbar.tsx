import '../styles/Navbar.css'
import ronflex from '../assets/ronflex.png'
import mewtwo from '../assets/mewtwo.png'
import SearchBar from './searchbar';

type NavbarProps = {
    onSearch: (query: string) => void;
};

const Navbar = ({ onSearch }: NavbarProps) => {

    return (
        <div className='flex flex-wrap justify-between items-center p-4 sm:p-6 gap-4'>
            <div className='flex flex-row items-center gap-2 sm:gap-4'>
                <img src={ronflex} alt="Ronflex" className='w-8 h-8 sm:w-20 sm:h-20 lg:w-30 lg:h-30'/>
                <h1 className='font-title text-lg sm:text-3xl lg:text-4xl font-extrabold tracking-wide pokedex-title'>Pokedex</h1>
            </div>
            
            <div className='flex flex-row items-center gap-2 sm:gap-4 w-full sm:w-auto'>
                <SearchBar 
                    onSearch={onSearch}
                />
                
                <img src={mewtwo} alt="Mewtwo" className='w-8 h-8 sm:w-20 sm:h-20 lg:w-30 lg:h-30 shrink-0'/>
            </div>
        </div>
    )
}

export default Navbar