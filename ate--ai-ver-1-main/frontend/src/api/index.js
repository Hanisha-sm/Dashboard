/**
 * Axios instance — all requests go through /api (proxied to FastAPI port 8000).
 */
import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

export default api
