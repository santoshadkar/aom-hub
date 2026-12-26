import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import { reloadAfterUpdate } from './lib/reloadAfterUpdate'
import { forgetScrollOnFreshVisit } from './lib/scroll'
import { routes } from './routes'

const root = document.getElementById('root')
if (!root) throw new Error('index.html has no #root element')

reloadAfterUpdate()
forgetScrollOnFreshVisit()
createRoot(root).render(
  <StrictMode>
    <RouterProvider router={createBrowserRouter(routes)} />
  </StrictMode>,
)
