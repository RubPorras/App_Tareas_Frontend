import { createContext, useContext, useState } from 'react'
import { login as apiLogin } from '../Services/Api'
import { isAuthenticated, saveToken, removeToken, getUserRole } from '../Services/Auth'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [authenticated, setAuthenticated] = useState(isAuthenticated())
  const [role, setRole] = useState(getUserRole())

  async function login(usernameOrEmail, password) {
    const response = await apiLogin(usernameOrEmail, password)

    if (response.ok) {
      const data = await response.json()

      saveToken(data.accessToken)
      setAuthenticated(true)
      setRole(getUserRole())
    }

    return response
  }

  function logout() {
    removeToken()
    setAuthenticated(false)
    setRole(null)
  }

  return (
    <AuthContext.Provider
      value={{
        authenticated,
        login,
        logout,
        role
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}