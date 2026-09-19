import { Navigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

function ProtectedRoute({ children, requiredRole }) {
  const { authenticated, role } = useAuth()

  if (!authenticated) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole && role !== requiredRole) {
    return <Navigate to="/tasks" replace />
  }

  return children
}

export default ProtectedRoute