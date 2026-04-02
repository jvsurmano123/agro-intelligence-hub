'use client'

import { useEffect, useState } from 'react'
import { Outfit } from 'next/font/google'
import {
  fetchRegions, fetchProjectConfig, saveProjectConfig,
  MarketRegion, ProjectMarketConfig, AnnualVariation
} from '@/lib/api/market'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const outfit = Outfit({ subsets: ['latin'] })

interface MarketSettingsProps {
  projectId: string
  farmId: string
  userRole: string // 'user' | 'consultant' | 'admin'
}

const COMMODITIES = [
  { value: 'BOI', label: 'Boi Gordo (@)', icon: '🐂' },
  { value: 'SOJA', label: 'Soja (sc 60kg)', icon: '🌱' },
  { value: 'MILHO', label: 'Milho (sc 60kg)', icon: '🌽' },
] as const

export default function MarketSettings({ projectId, farmId, userRole }: MarketSettingsProps) {
  const isConsultant = userRole === 'consultant' || userRole === 'admin'
  const [regions, setRegions] = useState<MarketRegion[]>([])
  const [configs, setConfigs] = useState<ProjectMarketConfig[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  // Form state per commodity
  const [formState, setFormState] = useState<Record<string, {
    region_id: string
    basis_pct: number
    annual_variations: AnnualVariation[]
  }>>({})

  useEffect(() => {
    Promise.all([fetchRegions(), fetchProjectConfig(projectId)])
      .then(([regs, cfgs]) => {
        setRegions(regs)
        setConfigs(cfgs)

        // Initialize form from existing configs
        const initial: Record<string, {
          region_id: string
          basis_pct: number
          annual_variations: AnnualVariation[]
        }> = {}
        for (const c of COMMODITIES) {
          const existing = cfgs.find(cfg => cfg.commodity === c.value)
          initial[c.value] = {
            region_id: existing?.region_id || '',
            basis_pct: existing?.basis_pct ?? 0,
            annual_variations: existing?.annual_variations?.length
              ? existing.annual_variations
              : Array.from({ length: 10 }, (_, i) => ({ year: i + 1, variation_pct: 0 })),
          }
        }
        setFormState(initial)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [projectId])

  const handleSave = async (commodity: string) => {
    const form = formState[commodity]
    if (!form?.region_id) {
      setError('Selecione uma praça de referência')
      return
    }
    setSaving(true)
    setError(null)
    setSuccess(false)
    try {
      await saveProjectConfig({
        project_id: projectId,
        farm_id: farmId,
        region_id: form.region_id,
        commodity,
        basis_pct: form.basis_pct,
        annual_variations: form.annual_variations.filter(v => v.variation_pct !== 0),
      })
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Erro ao salvar configuração')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="animate-pulse h-48 rounded-xl bg-slate-800/50" />
  }

  return (
    <div className="space-y-6">
      {!isConsultant && (
        <div className="rounded-lg border border-amber-900/50 bg-amber-950/20 p-3">
          <p className="text-sm text-amber-400">
            🔒 Modo visualização — apenas consultores podem editar configurações de mercado.
          </p>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-900/50 bg-red-950/20 p-3">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-emerald-900/50 bg-emerald-950/20 p-3">
          <p className="text-sm text-emerald-400">✓ Configuração salva com sucesso!</p>
        </div>
      )}

      {COMMODITIES.map((commodity) => {
        const form = formState[commodity.value]
        const commodityRegions = regions.filter(r => r.commodity === commodity.value)
        if (!form) return null

        return (
          <Card key={commodity.value} className="bg-[#0F172A] border-slate-800">
            <CardHeader>
              <CardTitle className={`${outfit.className} text-white flex items-center gap-2`}>
                <span>{commodity.icon}</span>
                {commodity.label}
              </CardTitle>
              <CardDescription className="text-slate-400">
                Configure a praça de referência e ajustes regionais
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Region Selector */}
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-1">
                  Praça de Referência
                </label>
                <select
                  value={form.region_id}
                  onChange={(e) => setFormState(prev => ({
                    ...prev,
                    [commodity.value]: { ...prev[commodity.value], region_id: e.target.value }
                  }))}
                  disabled={!isConsultant}
                  className="w-full rounded-md border border-slate-700 bg-slate-900 text-white p-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed focus:border-[#A3E635] focus:ring-1 focus:ring-[#A3E635] outline-none"
                >
                  <option value="">Selecione a praça...</option>
                  {commodityRegions.map(r => (
                    <option key={r.id} value={r.id}>
                      {r.name} ({r.state_code})
                    </option>
                  ))}
                </select>
              </div>

              {/* Basis Input */}
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-1">
                  Basis Regional (%)
                </label>
                <Input
                  type="number"
                  step="0.1"
                  min="-100"
                  max="100"
                  value={form.basis_pct}
                  onChange={(e) => setFormState(prev => ({
                    ...prev,
                    [commodity.value]: { ...prev[commodity.value], basis_pct: parseFloat(e.target.value) || 0 }
                  }))}
                  disabled={!isConsultant}
                  className="bg-slate-900 border-slate-700 text-white disabled:opacity-50"
                  placeholder="-2.5"
                />
                <p className="text-xs text-slate-500 mt-1">
                  Diferencial percentual sobre o preço da praça de referência
                </p>
              </div>

              {/* Annual Variations Table */}
              <div>
                <label className="text-sm font-medium text-slate-300 block mb-2">
                  Variação Anual Esperada (%)
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {form.annual_variations.slice(0, 10).map((v, idx) => (
                    <div key={v.year} className="space-y-1">
                      <span className="text-xs text-slate-500 block text-center">
                        Ano {v.year}
                      </span>
                      <Input
                        type="number"
                        step="0.5"
                        value={v.variation_pct}
                        onChange={(e) => {
                          const newVars = [...form.annual_variations]
                          newVars[idx] = { ...newVars[idx], variation_pct: parseFloat(e.target.value) || 0 }
                          setFormState(prev => ({
                            ...prev,
                            [commodity.value]: { ...prev[commodity.value], annual_variations: newVars }
                          }))
                        }}
                        disabled={!isConsultant}
                        className="bg-slate-900 border-slate-700 text-white text-center text-sm h-8 disabled:opacity-50"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Save Button */}
              {isConsultant && (
                <Button
                  onClick={() => handleSave(commodity.value)}
                  disabled={saving || !form.region_id}
                  className="bg-[#A3E635] text-[#020617] font-semibold hover:bg-[#8BBD2D] disabled:opacity-50"
                >
                  {saving ? 'Salvando...' : 'Salvar Configuração'}
                </Button>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
