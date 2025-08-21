import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './pages/Home.jsx'
import CompanyInfo from './pages/CompanyInfo.jsx'

const router = createBrowserRouter([
  {path: '/', element: <Home />},
  {path: '/:slug', element: <CompanyInfo />},
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
