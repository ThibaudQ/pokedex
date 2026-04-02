import { createBrowserRouter } from 'react-router-dom';
import MainPage from '../pages/MainPage';
import DetailCard from '../components/DetailCard';

const router = createBrowserRouter([
  { path: '/', element: <MainPage /> },
  { path: '/detail/:id', element: <DetailCard /> },
]);

export default router;