'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie'
import toast from 'react-hot-toast'

export interface User {
  id: string
  email: string
  name: string
  role: 'dpo' | 'department' | 'user'
  department?: string
  avatar?: string
  permissions: string[]
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  updateUser: (userData: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for existing session on mount
    const token = Cookies.get('auth-token')
    const userData = Cookies.get('user-data')
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData)
        setUser(parsedUser)
      } catch (error) {
        console.error('Error parsing user data:', error)
        Cookies.remove('auth-token')
        Cookies.remove('user-data')
      }
    }
    
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      setLoading(true)
      
      // Mock authentication - replace with actual API call
      const mockUsers: User[] = [
        {
          id: '1',
          email: 'dpo@ndpc.gov.ng',
          name: 'John Doe',
          role: 'dpo',
          permissions: ['view_all', 'manage_users', 'view_analytics', 'manage_breaches']
        },
        {
          id: '2',
          email: 'dept@company.com',
          name: 'Jane Smith',
          role: 'department',
          department: 'IT Department',
          permissions: ['upload_ropa', 'submit_reports', 'view_feedback']
        },
        {
          id: '3',
          email: 'user@company.com',
          name: 'Bob Johnson',
          role: 'user',
          permissions: ['view_policies', 'submit_requests']
        }
      ]

      const foundUser = mockUsers.find(u => u.email === email)
      
      if (foundUser && password === 'password123') {
        // Store auth data
        const token = 'mock-jwt-token-' + Date.now()
        Cookies.set('auth-token', token, { expires: 7 })
        Cookies.set('user-data', JSON.stringify(foundUser), { expires: 7 })
        
        setUser(foundUser)
        toast.success('Login successful!')
        
        // Redirect based on role
        setTimeout(() => {
          switch (foundUser.role) {
            case 'dpo':
              router.push('/dashboard/dpo')
              break
            case 'department':
              router.push('/dashboard/department')
              break
            case 'user':
              router.push('/dashboard/user')
              break
          }
        }, 100)
        
        return true
      } else {
        toast.error('Invalid credentials')
        return false
      }
    } catch (error) {
      console.error('Login error:', error)
      toast.error('Login failed. Please try again.')
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    Cookies.remove('auth-token')
    Cookies.remove('user-data')
    setUser(null)
    toast.success('Logged out successfully')
    router.push('/login')
  }

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData }
      setUser(updatedUser)
      Cookies.set('user-data', JSON.stringify(updatedUser), { expires: 7 })
    }
  }

  const value = {
    user,
    loading,
    login,
    logout,
    updateUser,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}