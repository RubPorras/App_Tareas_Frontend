import { useState } from 'react'
import { useAuth } from '../Context/AuthContext.jsx'

function Login() {
  const { login } = useAuth()
  const [usernameOrEmail, setUsernameOrEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit(event) {
  event.preventDefault()

  const response = await login(usernameOrEmail, password)

  console.log('Status:', response.status)

  if (response.ok) {
    console.log('Login exitoso')
    console.log(JSON.parse(atob(localStorage.getItem('token').split('.')[1])))
    } else {
      console.log('Login fallido:', response.status)
    }
  }

  return (
    <div className="flex justify-center p-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold">
          Iniciar sesión
        </h1>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">

          <div>
            <label className="block font-medium">
              Usuario o correo
            </label>

            <input
              type="text"
              value={usernameOrEmail}
              onChange={(event) => setUsernameOrEmail(event.target.value)}
              className="mt-1 w-full rounded border border-gray-300 p-2"
            />
          </div>

          <div>
            <label className="block font-medium">
              Contraseña
            </label>

            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1 w-full rounded border border-gray-300 p-2"
            />
          </div>

          <button
            type="submit"
            className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700"
          >
            Iniciar sesión
          </button>

        </form>
      </div>
    </div>
  )
}

export default Login