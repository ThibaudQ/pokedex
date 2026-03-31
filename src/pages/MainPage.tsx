import '../styles/MainPage.css'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import charmander from '../assets/004.png'
import { Link } from 'react-router-dom';
import PokeBallBgLarge from '../assets/PokeBallBgLarge';

const MainPage = () => {
    return (
        
        <div className='min-h-screen flex flex-col relative' style={{ background: "linear-gradient(135deg, #E63946, #F1FAEE)" }}>
            <PokeBallBgLarge />
            <header className='relative'><Navbar /></header>
            <div className='relative mt-5 font-title'>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 p-10 gap-8'>

                    <Link to="/detail">
                        <div className='flex flex-col items-center p-5 relative hover:border-2 hover:border-[#2B2D42] rounded-lg transition duration-300 ease-in-out'>
                            <span className='absolute top-3 right-3 bg-[#D62839] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center z-10'>#4</span>
                            <img src={charmander} alt="" className='max-w-40 max-h-40' />
                            <h1 className='text-xl font-bold text-[#2B2D42]'>Charmander</h1>
                        </div>
                    </Link>

                </div>
            </div>
            <footer className='relative'><Footer /></footer>
        </div>
    );
}


export default MainPage