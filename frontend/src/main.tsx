import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, 
  createRouter,
 createRootRoute,
  createRoute,
  Outlet,
  Link,
} from '@tanstack/react-router'
import './index.css'

// Import routes
import Optimize from './routes/Optimize.tsx'
import History from './routes/History.tsx'

const queryClient = new QueryClient()

// Root route with shared layout (tabs)
const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Navigation Tabs */}
      <div className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-8 py-6">
          <div className="flex justify-center gap-12 border-b border-green-200">
            <Link
              to="/"
              activeProps={{ className: 'text-green-800 border-b-4 border-green-600' }}
              className="pb-4 px-6 text-xl font-medium text-gray-600 hover:text-green-800 transition"
            >
              Optimize
            </Link>
            <Link
              to="/history"
              activeProps={{ className: 'text-green-800 border-b-4 border-green-600' }}
              className="pb-4 px-6 text-xl font-medium text-gray-600 hover:text-green-800 transition"
            >
              History
            </Link>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="p-8">
        <Outlet />
      </div>
    </div>
  ),
})

// Optimize route
const optimizeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Optimize,
})

// History route
const historyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/history',
  component: History,
})

// Build route tree
const routeTree = rootRoute.addChildren([optimizeRoute, historyRoute])

// Create router
const router = createRouter({
  routeTree,
})

// Render
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>,
)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>,
)