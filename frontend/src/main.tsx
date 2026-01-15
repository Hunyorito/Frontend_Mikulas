import { StrictMode } from 'react'

import "bootstrap/dist/css/bootstrap.min.css";
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Route } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import App from './App.tsx'
import {Contex} from './context.tsx'
import{Kids} from "./Kids.tsx"
import{Gift} from "./Gift.tsx"
import {Creat} from "./Creats.tsx"
import {Delete} from "./Delete.tsx"
import {Gift_Crear} from "./Creat_Gift.tsx"


const router = createBrowserRouter([
  {
    path:"/",
    element:<App/>,
     children: [
      {index: true},
      {path:"/kids", Component:Kids},
      {path:"/gift",Component:Gift},
      {path:"/kids-to-gift",Component:Creat},
      {path:"/delete",Component:Delete},
      {path:"/create-gift", Component:Gift_Crear},
     ]
  }
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <Contex>
      <RouterProvider router={router} />
    </Contex>
  </StrictMode>,
)
