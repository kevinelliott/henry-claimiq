'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('signup')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const router = useRouter()
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) {
        setMessage(error.message)
      } else {
        setMessage('Account created! Check your email for a confirmation link.')
        setTimeout(() => router.push('/dashboard'), 1500)
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setMessage(error.message)
      } else {
        router.push('/dashboard')
      }
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <span className="text-2xl">💰</span>
            <span className="text-xl font-bold">Claim<span className="text-[#10b981]">IQ</span></span>
          </Link>
          <h1 className="text-2xl font-bold">
            {mode === 'signup' ? 'Start Finding Credits' : 'Welcome Back'}
          </h1>
          <p className="text-[#9ca3af] mt-1">
            {mode === 'signup' ? '14-day free trial. No credit card required.' : 'Sign in to your account.'}
          </p>
        </div>

        <div className="card">
          <div className="flex gap-2 mb-6 bg-[#0d1420] rounded-lg p-1">
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition ${
                mode === 'signup' ? 'bg-[#10b981] text-white' : 'text-[#6b7280]'
              }`}
            >
              Sign Up Free
            </button>
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition ${
                mode === 'login' ? 'bg-[#10b981] text-white' : 'text-[#6b7280]'
              }`}
            >
              Sign In
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-[#9ca3af] mb-1.5">Email</label>
              <input
                type="email"
                className="input-field"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@company.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-[#9ca3af] mb-1.5">Password</label>
              <input
                type="password"
                className="input-field"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
            {message && (
              <p className={`text-sm ${message.includes('error') || message.includes('Invalid') ? 'text-[#ef4444]' : 'text-[#10b981]'}`}>
                {message}
              </p>
            )}
            <button type="submit" className="btn-primary w-full" disabled={loading}>
              {loading ? 'Loading...' : mode === 'signup' ? 'Start Finding Credits →' : 'Sign In →'}
            </button>
          </form>

          {mode === 'signup' && (
            <p className="text-center text-xs text-[#6b7280] mt-4">
              By signing up you agree to our terms. Your data is encrypted and never sold.
            </p>
          )}
        </div>

        <p className="text-center text-[#6b7280] text-sm mt-4">
          <Link href="/" className="hover:text-white transition">← Back to ClaimIQ</Link>
        </p>
      </div>
    </div>
  )
}
