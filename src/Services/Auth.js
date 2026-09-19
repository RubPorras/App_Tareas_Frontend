const TOKEN_KEY = 'token'

export function saveToken(token) {
  localStorage.setItem(TOKEN_KEY, token)
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export function isAuthenticated() {
  return getToken() !== null
}

export function getUserRole() {
  const token = getToken()

  if (!token) {
    return null
  }

  const payload = JSON.parse(atob(token.split('.')[1]))

  return payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
}