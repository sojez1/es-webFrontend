import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { MesRoutes } from './MenuNavigation/MesRoutes.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={MesRoutes}/>
    
  </StrictMode>,
)
