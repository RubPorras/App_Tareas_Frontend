import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUser, getErrorMessage } from '../Services/Api'

function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setFieldErrors({})

    if (form.password !== form.confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setSubmitting(true)

    try {
      const response = await createUser({
        username: form.username,
        email: form.email,
        password: form.password,
      })

      if (response.ok) {
        navigate('/admin')
        return
      }

      if (response.status === 400) {
        // ValidationProblemDetails: { errors: { Campo: ["mensaje", ...] } }
        const data = await response.json().catch(() => null)
        setFieldErrors(data?.errors ?? {})
        setError('Revisa los datos ingresados.')
      } else if (response.status === 409) {
        const data = await response.json().catch(() => null)
        setError(data?.message ?? getErrorMessage(response.status))
      } else {
        setError(getErrorMessage(response.status))
      }
    } catch (err) {
      console.error(err)
      setError('No se pudo conectar con el servidor.')
    } finally {
      setSubmitting(false)
    }
  }

  // FluentValidation devuelve las claves con la capitalización de la propiedad
  // (Username, Email, Password), por eso se busca sin distinguir mayúsculas.
  function errorsFor(name) {
    const key = Object.keys(fieldErrors).find(
      (k) => k.toLowerCase() === name
    )
    return key ? fieldErrors[key] : []
  }

  const inputClass =
    'mt-1 w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none'

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Crear usuario</h1>

      <form onSubmit={handleSubmit} className="mt-6 max-w-md space-y-4">
        {error && (
          <div className="rounded-md bg-red-100 p-3 text-red-700">{error}</div>
        )}

        <div>
          <label htmlFor="username">Nombre de usuario</label>
          <input
            id="username"
            name="username"
            value={form.username}
            onChange={handleChange}
            className={inputClass}
            required
          />
          {errorsFor('username').map((msg) => (
            <p key={msg} className="mt-1 text-sm text-red-600">{msg}</p>
          ))}
        </div>

        <div>
          <label htmlFor="email">Correo electrónico</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
            required
          />
          {errorsFor('email').map((msg) => (
            <p key={msg} className="mt-1 text-sm text-red-600">{msg}</p>
          ))}
        </div>

        <div>
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            className={inputClass}
            required
          />
          {errorsFor('password').map((msg) => (
            <p key={msg} className="mt-1 text-sm text-red-600">{msg}</p>
          ))}
        </div>

        <div>
          <label htmlFor="confirmPassword">Confirmar contraseña</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {submitting ? 'Creando...' : 'Crear usuario'}
          </button>

          <Link to="/admin" className="text-gray-600 hover:underline">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  )
}

export default Register