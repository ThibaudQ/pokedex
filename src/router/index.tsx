import { createBrowserRouter } from 'react-router-dom';
import MainPage from '../pages/MainPage/index';
import DetailCard from '../pages/DetailCard/index';

const router = createBrowserRouter([
  { path: '/', element: <MainPage /> },
  { path: '/detail/:id', element: <DetailCard /> },
]);

export default router;