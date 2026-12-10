import { getToken } from './Auth'

//localhost
//const API_URL = 'http://localhost:8080'

//render
const API_URL = 'https://app-tareas-frontend.onrender.com'

async function apiRequest(endpoint, options = {}) {
  const token = getToken()

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
      ...options.headers,
    },
  })

  return response
}

export async function login(usernameOrEmail, password) {
  return apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      usernameOrEmail,
      password,
    }),
  })
}

export async function getTasks() {
  return apiRequest('/api/tasks')
}

export async function createTask(task) {
  return apiRequest('/api/tasks', {
    method: 'POST',
    body: JSON.stringify(task),
  })
}

export async function updateTask(id, task) {
  return apiRequest(`/api/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(task),
  })
}

export async function deleteTask(id) {
  return apiRequest(`/api/tasks/${id}`, {
    method: 'DELETE',
  })
}

export function getErrorMessage(status) {
  switch (status) {
    case 400:
      return 'La solicitud contiene datos inválidos.'

    case 401:
      return 'No estás autenticado.'

    case 403:
      return 'No tienes permisos para realizar esta acción.'

    case 404:
      return 'El recurso solicitado no existe.'

    case 409:
      return 'La operación entra en conflicto con el estado actual.'

    case 500:
      return 'Ocurrió un error en el servidor.'

    default:
      return 'Ocurrió un error inesperado.'
  }
}

export async function getUsers() {
  return apiRequest('/api/users')
}

export function createUser(userData) {
  return apiRequest('/api/users', {
    method: 'POST',
    body: JSON.stringify(userData),
  })
}

export async function promoteUser(id) {
  return apiRequest(`/api/users/${id}/promote`, {
    method: 'POST',
  })
}

export async function demoteUser(id) {
  return apiRequest(`/api/users/${id}/demote`, {
    method: 'POST',
  })
}

export async function toggleUserActive(id) {
  return apiRequest(`/api/users/${id}/toggle-active`, {
    method: 'POST',
  })
}