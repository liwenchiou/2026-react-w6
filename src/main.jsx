import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './assets/style.css'
import { createHashRouter, RouterProvider } from 'react-router'
import routes from './router.jsx'
const router = createHashRouter(routes)

import { ToastProvider } from './contexts/ToastContext';

createRoot(document.getElementById('root')).render(
  <ToastProvider>
    <RouterProvider router={router} />
  </ToastProvider>,
)