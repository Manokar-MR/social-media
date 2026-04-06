import { Navigate } from 'react-router-dom'
import { isSignedIn } from './session'

/** Unknown paths: home if signed in, otherwise login. */
export default function CatchAllRedirect() {
  return isSignedIn() ? <Navigate to="/" replace /> : <Navigate to="/login" replace />
}
