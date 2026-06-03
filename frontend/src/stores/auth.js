import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'

export const useAuthStore = defineStore('auth', () => {
  // State
  const token = ref(localStorage.getItem('token') || '')
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const isEmployee = computed(() => user.value?.role === 'employee')

  // Actions
  const register = async (payload) => {
    try {
      const response = await api.post('/auth/register', payload)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }

  const login = async (username, password) => {
    try {
      const response = await api.post('/auth/login', {
        username,
        password
      })

      const { token: newToken, user: userData } = response.data

      // Store token and user in localStorage and state
      localStorage.setItem('token', newToken)
      localStorage.setItem('user', JSON.stringify(userData))

      token.value = newToken
      user.value = userData

      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }

  const logout = () => {
    token.value = ''
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return {
    token,
    user,
    isAuthenticated,
    isAdmin,
    isEmployee,
    register,
    login,
    logout
  }
})
