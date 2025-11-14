import { createBrowserRouter } from 'react-router';
import AppLayout from './layouts/app-layout';
import App from './App';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: App,
      },
    ],
  },
]);
