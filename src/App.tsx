import { useEffect, useState } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { motion } from 'motion/react'
import { AuthPanel } from './features/auth/AuthPanel'

function App() {
  const isSupabaseConfigured = Boolean(
    import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  )
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null)
  const [supabaseError, setSupabaseError] = useState('')

  useEffect(() => {
    if (!isSupabaseConfigured) return

    let mounted = true
    void import('./lib/supabase')
      .then(({ getSupabaseClient }) => {
        if (mounted) setSupabase(getSupabaseClient())
      })
      .catch((error: unknown) => {
        if (mounted) {
          setSupabaseError(
            error instanceof Error ? error.message : 'No se pudo inicializar Supabase.',
          )
        }
      })

    return () => {
      mounted = false
    }
  }, [isSupabaseConfigured])

  return (
    <main className="grid min-h-screen place-items-center px-6 py-16">
      <motion.section
        className="w-full max-w-2xl text-center"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-amber-300">
          Tu próxima obsesión empieza aquí
        </p>
        <h1 className="text-6xl font-semibold tracking-tight text-stone-50 sm:text-8xl">
          plotwist<span className="text-amber-300">.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-stone-400">
          Descubre películas y series que encajan contigo.
        </p>

        {!isSupabaseConfigured ? (
          <p className="mx-auto mt-10 max-w-md rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-stone-300">
            Para habilitar el acceso, configura `VITE_SUPABASE_URL` y
            `VITE_SUPABASE_PUBLISHABLE_KEY` en `.env.local`.
          </p>
        ) : supabase ? (
          <AuthPanel supabase={supabase} />
        ) : (
          <p className="mx-auto mt-10 max-w-md rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-stone-300" role="status">
            {supabaseError || 'Conectando con Supabase…'}
          </p>
        )}
      </motion.section>
    </main>
  )
}

export default App
