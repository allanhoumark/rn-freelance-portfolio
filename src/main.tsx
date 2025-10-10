import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './app/styles/globals.css';

const router = createBrowserRouter([
  {
    path: '/',
    lazy: () => import('./app/routes/root'),
    children: [
      { index: true, lazy: () => import('./app/routes/index') },
      { path: 'work', lazy: () => import('./app/routes/work') },
      { path: 'about', lazy: () => import('./app/routes/about') },
      { path: 'contact', lazy: () => import('./app/routes/contact') },
      { path: '*', lazy: () => import('./app/routes/not-found') },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
