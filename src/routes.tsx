import { createBrowserRouter } from 'react-router';
import AppLayout from './layouts/app-layout';
import GameDetailPage from './pages/game-detail-page';
import HomePage from './pages/home-page';
import ErrorPage from './pages/error-page';
import { PAGES } from './configs';

export const router = createBrowserRouter([
  {
    path: PAGES.HOME,
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: PAGES.GAMEDETAIL,
        element: <GameDetailPage />,
      },
    ],
  },
]);
