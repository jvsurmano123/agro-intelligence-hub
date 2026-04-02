'use client'

import { useRouter } from 'next/navigation'
import { Outfit } from 'next/font/google'
import { Button } from '@/components/ui/button'

const outfit = Outfit({ subsets: ['latin'] })

export default function NewFarmPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-[#020617] p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <Button
          variant="outline"
          onClick={() => router.push('/dashboard')}
          className="border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900"
        >
          Voltar ao Dashboard
        </Button>
        <h1 className={`${outfit.className} text-3xl font-bold text-white`}>
          Cadastro de Fazenda
        </h1>
        <p className="text-slate-400">Funcionalidade em construcao.</p>
      </div>
    </div>
  )
}
