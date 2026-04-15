
import { SWRConfig } from 'swr';
import './App.css'
import router from './router';
import { RouterProvider } from 'react-router-dom';

function App() {

  return (
    <SWRConfig value={{ revalidateOnFocus: false }}>
    <RouterProvider router={router} />
  </SWRConfig>
  );
  
}

export default App
