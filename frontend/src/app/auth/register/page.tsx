'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Outfit } from 'next/font/google'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button, buttonVariants } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { signUpWithEmail } from '@/lib/supabase/auth'
import { cn } from '@/lib/utils'

const outfit = Outfit({ subsets: ['latin'] })

export default function RegisterPage() {
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    const { user, error } = await signUpWithEmail(email, password, fullName)
    
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSuccess(true)
      setLoading(false)
      // Se a confirmação de e-mail estiver desativada no Supabase, podemos redirecionar direto
      // router.push('/dashboard')
    }
  }

  return (
    <div className="flex min-h-screen bg-[#020617]">
      {/* Esquerda: Hero */}
      <div className="relative hidden w-0 flex-1 overflow-hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#020617] via-[#0F172A] to-[#064E3B] opacity-90" />
        <div className="relative flex h-full flex-col items-center justify-center px-12 text-center">
          <div className="mb-6 h-1 w-24 bg-[#A3E635]" />
          <h1 className={`${outfit.className} text-5xl font-bold tracking-tight text-white lg:text-7xl`}>
            Junte-se à Elite <br />
            <span className="text-[#A3E635]">do Consultor Agro.</span>
          </h1>
          <p className="mt-8 max-w-lg text-lg text-slate-400">
            Escalabilidade, precisão e confiança em um único ecossistema inteligente.
          </p>
        </div>
      </div>

      {/* Direita: Form */}
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <Card className="border-[#064E3B] bg-[#0F172A]">
            <CardHeader className="space-y-1">
              <CardTitle className={`${outfit.className} text-2xl font-bold tracking-tight text-white`}>
                Criar Conta de Consultor
              </CardTitle>
              <CardDescription className="text-slate-400">
                Comece sua jornada no Agro-Intelligence Hub
              </CardDescription>
            </CardHeader>
            <CardContent>
              {success ? (
                <div className="space-y-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#064E3B]">
                    <svg className="h-6 w-6 text-[#A3E635]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-xl font-semibold text-white">Conta solicitada!</h2>
                  <p className="text-slate-400 text-sm">
                    Verifique seu e-mail para confirmar o cadastro e acessar o dashboard.
                  </p>
                  <Link 
                    href="/auth/login" 
                    className={cn(
                      buttonVariants({ className: "w-full bg-[#A3E635] text-[#020617] hover:bg-[#8BBD2D] font-semibold" })
                    )}
                  >
                    Voltar para o Login
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-slate-300">Nome Completo</Label>
                    <Input 
                      id="fullName" 
                      type="text" 
                      placeholder="Seu nome" 
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="border-slate-800 bg-slate-900 text-white focus:border-[#A3E635] focus:ring-[#A3E635]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-300">Email Profissional</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="voce@consultoria.com" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="border-slate-800 bg-slate-900 text-white focus:border-[#A3E635] focus:ring-[#A3E635]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-slate-300">Senha</Label>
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
                    {loading ? 'Processando...' : 'Criar Conta de Consultor'}
                  </Button>
                </form>
              )}
              <div className="mt-6 text-center text-sm">
                <span className="text-slate-400">Já possui conta? </span>
                <Link href="/auth/login" className="font-semibold text-[#A3E635] hover:underline">
                  Entrar no Hub
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
