import { createClient } from './supabase/client'

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000'

export async function fetchFromBackend(endpoint: string, options: RequestInit = {}) {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()

  const headers = {
    ...options.headers,
    'Authorization': `Bearer ${session?.access_token || ''}`,
    'Content-Type': 'application/json',
  }

  const response = await fetch(`${BACKEND_URL}${endpoint}`, {
    ...options,
    headers,
  })

  // Log error for debugging during UAT
  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({ detail: 'Unknown backend error' }))
    console.error('Backend Integration Error:', errorBody)
    throw new Error(errorBody.detail || 'Falha na comunicação com o servidor backend.')
  }

  return response.json()
}
