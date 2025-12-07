import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import routes from './routes/routes'
import { FilterProvider } from './context/FilterContext'


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FilterProvider>
      <RouterProvider router={routes} />
    </FilterProvider>
  </React.StrictMode>,
)