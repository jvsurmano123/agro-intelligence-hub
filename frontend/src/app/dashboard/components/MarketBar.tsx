'use client'

import { useEffect, useState } from 'react'
import { Outfit } from 'next/font/google'
import { fetchLatestPrices, MarketPriceLatest } from '@/lib/api/market'

const outfit = Outfit({ subsets: ['latin'] })

const COMMODITY_ICONS: Record<string, string> = {
  BOI: '🐂',
  SOJA: '🌱',
  MILHO: '🌽',
}

const COMMODITY_LABELS: Record<string, string> = {
  BOI: 'Boi Gordo',
  SOJA: 'Soja',
  MILHO: 'Milho',
}

export default function MarketBar() {
  const [prices, setPrices] = useState<MarketPriceLatest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchLatestPrices()
      .then(setPrices)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex gap-3 overflow-x-auto pb-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 w-48 rounded-xl bg-slate-800/50 animate-pulse shrink-0" />
        ))}
      </div>
    )
  }

  if (error || prices.length === 0) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0F172A]/80 p-4">
        <p className="text-sm text-slate-500">
          {error ? `Erro ao carregar cotações: ${error}` : 'Cotações indisponíveis — execute o scraper para atualizar.'}
        </p>
      </div>
    )
  }

  // Group by commodity, take first of each
  const grouped = prices.reduce((acc, p) => {
    if (!acc[p.commodity]) acc[p.commodity] = p
    return acc
  }, {} as Record<string, MarketPriceLatest>)

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {Object.entries(grouped).map(([commodity, price]) => (
        <div
          key={commodity}
          className="shrink-0 rounded-xl border border-slate-800 bg-[#0F172A]/80 backdrop-blur-sm p-4 min-w-[180px] hover:border-[#064E3B] transition-colors duration-200"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{COMMODITY_ICONS[commodity]}</span>
            <span className={`${outfit.className} text-sm font-semibold text-slate-300`}>
              {COMMODITY_LABELS[commodity]}
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className={`${outfit.className} text-xl font-bold text-[#A3E635]`}>
              R$ {price.price_brl.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span className="text-xs text-slate-500">/{price.unit}</span>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            {price.region_name} · {new Date(price.date).toLocaleDateString('pt-BR')}
          </p>
        </div>
      ))}
    </div>
  )
}
