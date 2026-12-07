import { createBrowserRouter } from 'react-router-dom';
import MainPage from '../pages/MainPage/index';
import DetailCard from '../pages/DetailCard/index';
import MessagePage from '../components/MessagePage';

const router = createBrowserRouter([
  { path: '/', element: <MainPage /> },
  { path: '/detail/:id', element: <DetailCard /> },
  { path: '*', element: <MessagePage title='404' message='This page does not exist.' /> },
]);

export default router;