function UserCard({ user, onPromote, onDemote, onToggleActive, changingRole, changingActive }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold">
        {user.username}
      </h2>

      <p className="mt-1 text-sm text-gray-600">
        {user.email}
      </p>

      <p className="mt-2 text-sm">
        Rol: {user.role}
      </p>

      <p className="text-sm">
        Estado: {user.isActive ? 'Activo' : 'Inactivo'}
      </p>
      {user.role === 'User' && (
        <button
          type="button"
          onClick={() => onPromote(user.id)}
          disabled={changingRole}
          className="mt-3 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          {changingRole ? 'Procesando...' : 'Promover a Admin'}
        </button>
      )}

      {user.role === 'Admin' && (
        <button
          type="button"
          onClick={() => onDemote(user.id)}
          disabled={changingRole}
          className="mt-3 rounded-md bg-yellow-600 px-3 py-2 text-sm font-medium text-white hover:bg-yellow-700"
        >
          {changingRole ? 'Procesando...' : 'Degradar a User'}
        </button>
      )}

      {user.isActive ? (
        <button
          type="button"
          onClick={() => onToggleActive(user.id)}
          disabled={changingActive}
          className="mt-3 rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          {changingActive ? 'Procesando...' : 'Desactivar'}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onToggleActive(user.id)}
          disabled={changingActive}
          className="mt-3 rounded-md bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          {changingActive ? 'Procesando...' : 'Activar'}
        </button>
      )}
    </div>
  )
}

export default UserCard