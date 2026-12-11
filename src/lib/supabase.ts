import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let client: SupabaseClient | undefined

export function getSupabaseClient(): SupabaseClient {
  if (client) return client

  const url = import.meta.env.VITE_SUPABASE_URL
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

  if (!url || !publishableKey) {
    throw new Error(
      'Missing Supabase configuration. Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local.',
    )
  }

  const projectUrl = new URL(url)
  if (projectUrl.pathname !== '/' || projectUrl.search || projectUrl.hash) {
    throw new Error(
      'VITE_SUPABASE_URL must be the project root URL (https://<project-ref>.supabase.co), without /rest/v1.',
    )
  }

  client = createClient(projectUrl.origin, publishableKey)
  return client
}
