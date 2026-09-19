import { Link } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext.jsx'

function Header() {

  const { authenticated, role, logout } = useAuth()

  console.log('Autenticado:', authenticated)

  return (
    <header className="bg-gray-900 text-white p-4">
      <nav className="flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">
          Task API
        </Link>

        <div className="flex gap-4">
          <Link to="/" className="hover:text-gray-300">
            Inicio
          </Link>

          {authenticated ? (
            <>
              <Link to="/tasks" className="hover:text-gray-300">
                Tareas
              </Link>

              {role === 'Admin' && (
                <Link to="/admin" className="hover:text-gray-300">
                  Administración
                </Link>
              )}

              <button
                type="button"
                onClick={logout}
                className="hover:text-gray-300">
                Cerrar sesión
              </button>
            </>
          ) : (
            <Link to="/login" className="hover:text-gray-300">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Header