import { createBrowserRouter } from 'react-router';
import AppLayout from './layouts/app-layout';
import GameDetailPage from './pages/game-detail-page';
import HomePage from './pages/home-page';
import ErrorPage from './pages/error-page';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'games/:slug',
        element: <GameDetailPage />,
      },
    ],
  },
]);
