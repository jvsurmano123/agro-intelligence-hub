'use client'

import { use, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Outfit } from 'next/font/google'
import { getCurrentUser } from '@/lib/supabase/auth'
import { Button } from '@/components/ui/button'
import MarketSettings from './components/MarketSettings'

const outfit = Outfit({ subsets: ['latin'] })

export default function ProjectSettingsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const [userRole, setUserRole] = useState<string>('user')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCurrentUser().then(({ user }) => {
      if (user) {
        // Default role from user metadata or fallback to 'user'
        const role = user.user_metadata?.role || user.app_metadata?.role || 'user'
        setUserRole(role)
      }
      setLoading(false)
    }).catch(() => {
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#020617]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#A3E635] border-t-transparent" />
      </div>
    )
  }

  // TODO: In Phase 3, resolve farmId from a proper farms API lookup.
  // For now, use projectId as farmId since the farms API is not integrated yet.
  const farmId = id

  return (
    <div className="min-h-screen bg-[#020617] p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Button
          variant="outline"
          onClick={() => router.push('/dashboard')}
          className="border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900"
        >
          Voltar ao Dashboard
        </Button>

        <h1 className={`${outfit.className} text-3xl font-bold text-white`}>
          Configuracoes de Mercado
        </h1>
        <p className="text-slate-400">
          Ajuste as cotacoes, praca de referencia e variacoes anuais para o projeto.
        </p>

        <MarketSettings
          projectId={id}
          farmId={farmId}
          userRole={userRole}
        />
      </div>
    </div>
  )
}
