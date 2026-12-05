'use client'

import { Suspense, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { createSupabaseClient } from '@/app/lib/supabase/client'
import { Check, AlertCircle } from 'lucide-react'
import { Tagline } from '@/app/components/Tagline'
import { cn } from '@/app/lib/utils'

function AuthCallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const handleAuthCallback = async () => {
      const code = searchParams.get('code')
      const error = searchParams.get('error')
      const errorDescription = searchParams.get('error_description')
      const next = searchParams.get('next') || '/dashboard'

      if (error) {
        setStatus('error')
        setMessage(errorDescription || 'Authentication failed. Please try again.')
        return
      }

      if (code) {
        const supabase = createSupabaseClient()
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        
        if (error) {
          setStatus('error')
          setMessage(error.message)
          return
        }
        
        setStatus('success')
        setMessage('Successfully signed in!')
        
        setTimeout(() => {
          router.push(next)
          router.refresh()
        }, 1500)
      } else {
        setStatus('error')
        setMessage('Invalid authentication request.')
      }
    }

    handleAuthCallback()
  }, [searchParams, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6" />
          <Tagline variant="minimal" className="py-0" />
          <p className="text-muted-foreground">Completing sign in...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center py-12">
        {status === 'success' ? (
          <>
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Check className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Welcome Back!</h2>
            <p className="text-muted-foreground mb-8">{message}</p>
            <p className="text-sm text-muted-foreground">Redirecting to dashboard...</p>
          </>
        ) : (
          <>
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Authentication Failed</h2>
            <p className="text-muted-foreground mb-8">{message}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => router.push('/auth/login')}
                className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors"
              >
                Try Again
              </button>
              <Link
                href="/"
                className="flex-1 px-6 py-3 border-2 border-border text-foreground rounded-xl font-semibold hover:border-primary hover:text-primary transition-colors text-center"
              >
                Go Home
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    }>
      <AuthCallbackContent />
    </Suspense>
  )
}
