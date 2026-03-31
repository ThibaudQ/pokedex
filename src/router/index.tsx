import { createBrowserRouter } from 'react-router-dom';
import MainPage from '../components/MainPage';
import DetailCard from '../components/DetailCard';

const router = createBrowserRouter([
  { path: '/', element: <MainPage /> },
  { path: '/detail', element: <DetailCard /> },
]);

export default router;