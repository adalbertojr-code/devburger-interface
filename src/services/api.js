import axios from 'axios'

export const api = axios.create({
  baseURL: 'http://localhost:3001',
})

api.interceptors.request.use((config) => {
  const userData = localStorage.getItem('devburger:userData')
  if (userData) {
    config.headers.Authorization = `Bearer ${JSON.parse(userData).token}`
  }
  return config
})
