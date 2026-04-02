'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Outfit } from 'next/font/google'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { signInWithEmail } from '@/lib/supabase/auth'

const outfit = Outfit({ subsets: ['latin'] })

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    const { session, error } = await signInWithEmail(email, password)
    
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div className="flex min-h-screen bg-[#020617]">
      {/* Esquerda: Hero */}
      <div className="relative hidden w-0 flex-1 overflow-hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0F172A] to-[#064E3B] opacity-90" />
        <div className="relative flex h-full flex-col items-center justify-center px-12 text-center">
          <div className="mb-6 h-1 w-24 bg-[#A3E635]" />
          <h1 className={`${outfit.className} text-5xl font-bold tracking-tight text-white lg:text-7xl`}>
            Inteligência de Precisão <br />
            <span className="text-[#A3E635]">para o Agronegócio.</span>
          </h1>
          <p className="mt-8 max-w-lg text-lg text-slate-400">
            A ferramenta definitiva para gestão financeira e operacional de propriedades rurais.
          </p>
        </div>
      </div>

      {/* Direita: Form */}
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <Card className="border-[#064E3B] bg-[#0F172A]">
            <CardHeader className="space-y-1">
              <CardTitle className={`${outfit.className} text-2xl font-bold tracking-tight text-white`}>
                Entrar no Hub
              </CardTitle>
              <CardDescription className="text-slate-400">
                Acesse sua conta de consultor agro
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-300">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="voce@fazenda.com.br" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="border-slate-800 bg-slate-900 text-white focus:border-[#A3E635] focus:ring-[#A3E635]"
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-slate-300">Senha</Label>
                    <Link href="#" className="text-xs text-[#A3E635] hover:underline">
                      Esqueceu a senha?
                    </Link>
                  </div>
                  <Input 
                    id="password" 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="border-slate-800 bg-slate-900 text-white focus:border-[#A3E635] focus:ring-[#A3E635]"
                  />
                </div>
                {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full bg-[#A3E635] font-semibold text-[#020617] hover:bg-[#8BBD2D]"
                >
                  {loading ? 'Entrando...' : 'Entrar agora'}
                </Button>
              </form>
              <div className="mt-6 text-center text-sm">
                <span className="text-slate-400">Não possui acesso? </span>
                <Link href="/auth/register" className="font-semibold text-[#A3E635] hover:underline">
                  Criar Conta de Consultor
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
