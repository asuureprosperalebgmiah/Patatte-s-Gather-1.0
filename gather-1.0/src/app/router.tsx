import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import CheckoutPage from '../pages/CheckoutPage'
import MenuPage from '../pages/MenuPage'
import SuccessPage from '../pages/SuccessPage'
import TrackOrderPage from '../pages/TrackOrderPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/menu" replace />,
  },
  {
    path: '/menu',
    element: <MenuPage />,
  },
  {
    path: '/checkout',
    element: <CheckoutPage />,
  },
  {
    path: '/track',
    element: <TrackOrderPage />,
  },
  {
    path: '/success',
    element: <SuccessPage />,
  },
])

function AppRouter() {
  return <RouterProvider router={router} />
}

export default AppRouter
