import { Link } from 'react-router-dom';

type MessagePageProps = {
  title: string;
  message: string;
  backTo?: string;
};

const MessagePage = ({ title, message, backTo = '/' }: MessagePageProps) => (
  <main
    className='min-h-screen flex flex-col items-center justify-center gap-4 p-5 text-center'
    style={{ background: 'linear-gradient(135deg, #E63946, #F1FAEE)' }}
  >
    <h1 className='font-title text-3xl text-white sm:text-5xl'>{title}</h1>
    <p className='text-[#1D3557]'>{message}</p>
    <Link to={backTo} className='rounded-full bg-[#1D3557] px-6 py-2 font-semibold text-white transition-transform hover:scale-105'>
      Back to the Pokédex
    </Link>
  </main>
);

export default MessagePage;
