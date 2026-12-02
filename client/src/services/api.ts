const API_BASE_URL =
  (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api'

const AUTH_STORAGE_KEY = 'shiny_auth_session'

export class ApiClientError extends Error {
  status: number
  errors?: { field: string; message: string }[]

  constructor(message: string, status: number, errors?: { field: string; message: string }[]) {
    super(message)
    this.name = 'ApiClientError'
    this.status = status
    this.errors = errors
  }
}

interface RequestOptions extends RequestInit {
  token?: string
}

const getStoredToken = (): string | undefined => {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return undefined
    const parsed = JSON.parse(raw)
    return parsed?.token || undefined
  } catch {
    return undefined
  }
}

export async function apiClient<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { token, headers, ...customConfig } = options

  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  }

  const activeToken = token ?? getStoredToken()
  if (activeToken) {
    defaultHeaders['Authorization'] = `Bearer ${activeToken}`
  }

  const config: RequestInit = {
    ...customConfig,
    credentials: 'include',
    headers: {
      ...defaultHeaders,
      ...headers,
    },
  }

  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`

  try {
    const response = await fetch(url, config)
    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      if (response.status === 401 && endpoint !== '/auth/login' && endpoint !== '/auth/register') {
        window.dispatchEvent(new CustomEvent('shiny:unauthorized'))
      }
      throw new ApiClientError(
        data.message || `API error: ${response.status}`,
        response.status,
        data.errors
      )
    }

    return data as T
  } catch (error: any) {
    if (error instanceof ApiClientError) {
      throw error
    }
    console.warn(`[apiClient] Request to ${endpoint} failed:`, error.message)
    throw new ApiClientError(error.message || 'Network error', 0)
  }
}

export const api = {
  get: <T>(endpoint: string, options?: RequestOptions) =>
    apiClient<T>(endpoint, { ...options, method: 'GET' }),
  post: <T>(endpoint: string, body: any, options?: RequestOptions) =>
    apiClient<T>(endpoint, { ...options, method: 'POST', body: JSON.stringify(body) }),
  put: <T>(endpoint: string, body: any, options?: RequestOptions) =>
    apiClient<T>(endpoint, { ...options, method: 'PUT', body: JSON.stringify(body) }),
  patch: <T>(endpoint: string, body: any, options?: RequestOptions) =>
    apiClient<T>(endpoint, { ...options, method: 'PATCH', body: JSON.stringify(body) }),
  delete: <T>(endpoint: string, options?: RequestOptions) =>
    apiClient<T>(endpoint, { ...options, method: 'DELETE' }),
}
