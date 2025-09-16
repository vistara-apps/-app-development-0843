import React, { createContext, useContext, useState } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: '1',
    email: 'demo@dropflow.com',
    role: 'creator',
    name: 'Demo User'
  })
  const [isAuthenticated, setIsAuthenticated] = useState(true)

  const login = async (email, password) => {
    // Mock login
    setIsAuthenticated(true)
    setUser({
      id: '1',
      email,
      role: 'creator',
      name: 'Demo User'
    })
  }

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}