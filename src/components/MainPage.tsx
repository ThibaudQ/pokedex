import '../styles/MainPage.css'
import Navbar from './Navbar';

const MainPage = () => {
    return (
        
        <div className='min-h-screen flex flex-col' style={{ background: "linear-gradient(135deg, #FF9741, #FFCB75)" }}>
            <header><Navbar /></header>
            <div >content</div>
        </div>
    );
}


export default MainPage