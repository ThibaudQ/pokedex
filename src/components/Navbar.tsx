import '../styles/Navbar.css'
import ronflex from '../assets/ronflex.png'
import mewtwo from '../assets/mewtwo.png'

const Navbar = () => {
    return (
        <div className='flex flex-row justify-between items-center p-6' bg-transparent>
            <div >
                <img src={ronflex} alt="" className='max-w-30 max-h-30'/>
            </div>
            <h1 className='font-title text-4xl font-extrabold tracking-wide pokedex-title'>Pokedex</h1>
            <div >
                <img src={mewtwo} alt="" className='max-w-30 max-h-30'/>
            </div>
        </div>
            
        
    )
}

export default Navbar