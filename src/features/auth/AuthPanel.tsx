import { useEffect, useState, type FormEvent } from 'react'
import type { SupabaseClient, User } from '@supabase/supabase-js'

type AuthPanelProps = {
  supabase: SupabaseClient
}

export function AuthPanel({ supabase }: AuthPanelProps) {
  const [user, setUser] = useState<User | null>(null)
  const [email, setEmail] = useState('')
  const [ready, setReady] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null)
        setReady(true)
      }
    })

    void supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!mounted) return
      setUser(data.session?.user ?? null)
      if (sessionError) setError(sessionError.message)
      setReady(true)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [supabase])

  async function signInWithGoogle() {
    setBusy(true)
    setError('')
    setMessage('')

    const { error: signInError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })

    if (signInError) setError(signInError.message)
    setBusy(false)
  }

  async function sendMagicLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setMessage('')

    const { error: signInError } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin },
    })

    if (signInError) {
      setError(signInError.message)
    } else {
      setMessage('Te hemos enviado un enlace. Revisa tu correo para continuar.')
    }
    setBusy(false)
  }

  async function signOut() {
    setBusy(true)
    setError('')
    const { error: signOutError } = await supabase.auth.signOut()
    if (signOutError) setError(signOutError.message)
    setBusy(false)
  }

  if (!ready) {
    return <p className="mt-10 text-sm text-stone-400">Comprobando tu sesión…</p>
  }

  if (user) {
    return (
      <div className="mx-auto mt-10 max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 text-left">
        <p className="text-sm text-stone-400">Has iniciado sesión como</p>
        <p className="mt-1 break-all font-medium text-stone-100">{user.email ?? 'Cuenta de Google'}</p>
        <button
          className="mt-5 rounded-lg border border-white/15 px-4 py-2 text-sm text-stone-200 transition hover:bg-white/10 disabled:opacity-50"
          disabled={busy}
          onClick={() => void signOut()}
          type="button"
        >
          Cerrar sesión
        </button>
        {error && <p className="mt-4 text-sm text-rose-300" role="alert">{error}</p>}
      </div>
    )
  }

  return (
    <div className="mx-auto mt-10 max-w-md rounded-2xl border border-white/10 bg-white/5 p-6 text-left">
      <button
        className="flex w-full items-center justify-center gap-3 rounded-lg bg-stone-100 px-4 py-3 font-medium text-stone-900 transition hover:bg-white disabled:cursor-wait disabled:opacity-60"
        disabled={busy}
        onClick={() => void signInWithGoogle()}
        type="button"
      >
        <GoogleMark />
        Continuar con Google
      </button>

      <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-widest text-stone-500">
        <span className="h-px flex-1 bg-white/10" />
        o con correo
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <form className="space-y-3" onSubmit={(event) => void sendMagicLink(event)}>
        <label className="sr-only" htmlFor="magic-link-email">Correo electrónico</label>
        <input
          autoComplete="email"
          className="w-full rounded-lg border border-white/10 bg-black/20 px-4 py-3 text-stone-100 outline-none placeholder:text-stone-500 focus:border-amber-300"
          id="magic-link-email"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="tu@correo.com"
          required
          type="email"
          value={email}
        />
        <button
          className="w-full rounded-lg border border-amber-300/40 px-4 py-3 font-medium text-amber-200 transition hover:bg-amber-300/10 disabled:cursor-wait disabled:opacity-60"
          disabled={busy}
          type="submit"
        >
          Enviarme un enlace mágico
        </button>
      </form>

      {message && <p className="mt-4 text-sm text-emerald-300" role="status">{message}</p>}
      {error && <p className="mt-4 text-sm text-rose-300" role="alert">{error}</p>}
      <p className="mt-5 text-xs leading-5 text-stone-500">
        Al continuar, crearás o accederás a tu cuenta de Plotwist.
      </p>
    </div>
  )
}

function GoogleMark() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" transform="translate(0 5)" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.72 7.18l7.58 5.88c4.42-4.08 7.18-10.08 7.18-17.53Z" />
      <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z" transform="translate(0 5)" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.58-5.88c-2.11 1.42-4.81 2.26-8.32 2.26-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
    </svg>
  )
}
