'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Outfit } from 'next/font/google'
import { getCurrentUser, signOut } from '@/lib/supabase/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import MarketBar from './components/MarketBar'
import { fetchAllConfigs } from '@/lib/api/market'

const outfit = Outfit({ subsets: ['latin'] })

export default function DashboardPage() {
  const router = useRouter()
  const [userName, setUserName] = useState<string>('')
  const [projectId, setProjectId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadDashboard() {
      const { user } = await getCurrentUser()
      if (user) {
        setUserName(user.user_metadata?.full_name || user.email?.split('@')[0] || 'Consultor')

        // Try to find an existing project config for this user
        try {
          const configs = await fetchAllConfigs()
          if (configs.length > 0) {
            setProjectId(configs[0].project_id)
          }
        } catch {
          // No configs found or endpoint unavailable — button stays hidden
        }
      }
      setLoading(false)
    }
    loadDashboard()
  }, [])

  const handleSignOut = async () => {
    await signOut()
    router.push('/auth/login')
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#020617]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#A3E635] border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#020617] p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className={`${outfit.className} text-4xl font-bold text-white tracking-tight`}>
              Bem-vindo, {userName}
            </h1>
            <p className="text-slate-400 mt-1">Escritório Central do Consultor</p>
          </div>
          <Button 
            variant="outline" 
            onClick={handleSignOut}
            className="border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900"
          >
            Sair da Plataforma
          </Button>
        </div>

        {/* Market Quotes Bar */}
        <div className="space-y-2">
          <h2 className={`${outfit.className} text-sm font-semibold text-slate-400 uppercase tracking-wider`}>
            Cotações do Dia
          </h2>
          <MarketBar />
        </div>

        {/* Dashboard Grid Stubs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-[#0F172A] border-[#064E3B] col-span-1 md:col-span-2">
            <CardHeader>
              <CardTitle className={`${outfit.className} text-[#A3E635] text-xl`}>
                Nenhuma Propriedade Diagnosticada
              </CardTitle>
              <CardDescription className="text-slate-400">
                O seu hub de inteligência está pronto para os primeiros dados
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-400">
                Adicione sua primeira fazenda para iniciar a análise de viabilidade, 
                diagnóstico de infraestrutura e simulação de expansão.
              </p>
              <Button
                className="bg-[#A3E635] text-[#020617] font-semibold hover:bg-[#8BBD2D]"
                onClick={() => router.push('/dashboard/farms/new')}
              >
                Cadastrar Nova Fazenda
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-[#0F172A] border-[#064E3B]">
            <CardHeader>
              <CardTitle className={`${outfit.className} text-white font-semibold`}>
                Sugestões de IA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-lg bg-slate-900/50 border border-slate-800">
                <p className="text-sm text-slate-500 italic">
                  Aguardando dados de propriedades para gerar insights agronômicos e financeiros...
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project Configuration Link */}
        <div className="text-center">
          {projectId && (
            <Button
              variant="link"
              className="text-[#A3E635] hover:text-[#8BBD2D]"
              onClick={() => router.push(`/dashboard/projects/${projectId}`)}
            >
              Configurar Projeto Existente
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
