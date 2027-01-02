import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { RouterProvider } from 'react-router-dom'
import { MemberProvider } from './Components/Context/Context-member.tsx'

import router from './Components/Router/router.tsx'

createRoot(document.getElementById('root')!).render(

  <StrictMode>
    <MemberProvider>
  <RouterProvider router={router}/>
 
    </MemberProvider>
  </StrictMode>
)
