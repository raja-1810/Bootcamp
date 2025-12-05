import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { RouterProvider } from 'react-router-dom'
import routes from './routing/Router.jsx'
import Globalstorage from './context/Globalstorage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Globalstorage>
      <RouterProvider router={routes} />
    </Globalstorage>
  </StrictMode>
)
