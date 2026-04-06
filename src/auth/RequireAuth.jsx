import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { isSignedIn } from './session'

export default function RequireAuth() {
  const location = useLocation()

  if (!isSignedIn()) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
