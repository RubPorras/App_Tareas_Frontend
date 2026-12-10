import { useEffect, useState } from 'react'
import {  getUsers, getErrorMessage, promoteUser, demoteUser, toggleUserActive } from '../Services/Api'
import UserCard from '../components/UserCard'
import { Link } from 'react-router-dom'

function Admin() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [changingRole, setChangingRole] = useState(false)
  const [changingActive, setChangingActive] = useState(false)

  async function loadUsers() {

  setLoading(true)
  
    try {
      const response = await getUsers()

      if (response.ok) {
        const data = await response.json()
        setUsers(Array.isArray(data?.items) ? data.items : [])
        setError('')
      } else {
        setError(getErrorMessage(response.status))
      }
    } catch (err) {
      console.error(err)
      setError('No se pudo conectar con el servidor.')
    } finally {
      setLoading(false)
    }
  }

  async function handlePromote(id) {
    setError('')
    setChangingRole(true)

    const response = await promoteUser(id)

    console.log('Promote status:', response.status)

    if (response.ok) {
      await loadUsers()
    } else {
      setError(getErrorMessage(response.status))
    }

    setChangingRole(false)
  }

  async function handleDemote(id) {
    setError('')
    setChangingRole(true)

    const response = await demoteUser(id)

    console.log('Demote status:', response.status)

    if (response.ok) {
      await loadUsers()
    } else {
      setError(getErrorMessage(response.status))
    }

    setChangingRole(false)
  }

  async function handleToggleActive(id) {
    setError('')
    setChangingActive(true)

    const response = await toggleUserActive(id)

    console.log('Toggle active status:', response.status)

    if (response.ok) {
      await loadUsers()
    } else {
      setError(getErrorMessage(response.status))
    }

    setChangingActive(false)
  }

  useEffect(() => {
    loadUsers()
  }, [])

  return (
    <div className="flex items-start justify-between">
      <div>
        <h1 className="text-3xl font-bold">
          Administración
        </h1>

        <p className="mt-2 text-gray-600">
          Panel de administración.
        </p>
      </div>

      <Link
        to="/register"
        className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
        Crear usuario
      </Link>

      {error && (
        <div className="mt-4 rounded-md bg-red-100 p-3 text-red-700">
          {error}
        </div>
      )}

      <div className="mt-6 space-y-3">
        {loading ? (
          <p className="text-gray-500">
            Cargando usuarios...
          </p>
        ) : (
          users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onPromote={handlePromote}
              onDemote={handleDemote}
              onToggleActive={handleToggleActive}
              changingRole={changingRole}
              changingActive={changingActive}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default Admin