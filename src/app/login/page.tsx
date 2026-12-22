'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })
      if (result?.error) {
        setError(result.error)
      } else {
        router.push('/dashboard')
        router.refresh()
      }
    } catch (err: any) {
      setError(err.message || 'Login gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-gutter-md">
      <div className="w-full max-w-md bg-surface border border-border rounded-xl p-gutter-lg shadow-sm">
        <div className="flex items-center gap-gutter-sm mb-gutter-lg">
          <span className="w-8 h-8 rounded-md bg-primary text-on-primary flex items-center justify-center">
            <i data-lucide="layers" className="w-4 h-4" aria-hidden="true"></i>
          </span>
          <span className="font-headline text-title-lg text-text-primary tracking-tight">SIMS</span>
        </div>

        <h2 className="font-headline text-headline-md text-text-primary mb-gutter-md">Masuk ke SIMS</h2>

        {error && (
          <div className="mb-gutter-md p-gutter-sm rounded-md bg-error/10 text-error border border-error/20 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="email" className="font-label text-label-md text-text-primary">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-gutter-md py-2.5 rounded-md bg-surface text-text-primary border border-border font-body text-body-md placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none transition-colors duration-state-change"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="password" className="font-label text-label-md text-text-primary">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-gutter-md py-2.5 rounded-md bg-surface text-text-primary border border-border font-body text-body-md placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none transition-colors duration-state-change"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-md bg-primary text-on-primary shadow-sm hover:opacity-95 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors transition-transform duration-state-change ease-state-change cursor-pointer disabled:opacity-70"
          >
            {loading ? 'Memproses...' : 'Masuk'}
          </button>
        </form>

        <p className="mt-gutter-md text-center font-body text-body-sm text-text-secondary">
          Belum punya akun? Hubungi admin sekolah untuk pendaftaran.
        </p>

        <div className="mt-gutter-md text-center">
          <Link
            href="/"
            className="font-body text-body-sm text-primary hover:underline transition-colors duration-state-change"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  )
}
