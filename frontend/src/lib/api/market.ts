const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';

async function fetchWithAuth(path: string, options: RequestInit = {}) {
  const { createClient } = await import('@/lib/supabase/client');
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {}),
  };

  if (session?.access_token) {
    headers['Authorization'] = `Bearer ${session.access_token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    });
  } catch (networkError) {
    throw new Error('Servidor indisponivel. Verifique se o backend esta em execucao.');
  }

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({ detail: 'Network error' }));
    let message: string;
    if (typeof errorBody.detail === 'string') {
      message = errorBody.detail;
    } else if (Array.isArray(errorBody.detail)) {
      // FastAPI 422 validation errors: array of {msg, loc, type}
      message = errorBody.detail.map((e: { msg?: string; message?: string }) => e.msg || e.message || String(e)).join('; ');
    } else if (errorBody.message) {
      message = errorBody.message;
    } else {
      message = `HTTP ${response.status}`;
    }
    throw new Error(message);
  }

  return response.json();
}

// --- Types ---
export interface MarketRegion {
  id: string;
  name: string;
  state_code: string;
  cepea_id: string;
  commodity: 'BOI' | 'SOJA' | 'MILHO';
  unit: string;
  is_active: boolean;
}

export interface MarketPriceLatest {
  region_name: string;
  state_code: string;
  commodity: 'BOI' | 'SOJA' | 'MILHO';
  unit: string;
  price_brl: number;
  date: string;
}

export interface AnnualVariation {
  year: number;
  variation_pct: number;
}

export interface ProjectMarketConfig {
  id: string;
  project_id: string;
  farm_id: string;
  region_id: string;
  commodity: 'BOI' | 'SOJA' | 'MILHO';
  basis_pct: number;
  annual_variations: AnnualVariation[];
  created_at: string;
  updated_at: string;
}

export interface PriceProjection {
  year: number;
  base_price: number;
  basis_adjusted: number;
  variation_pct: number;
  projected_price: number;
}

// --- API Functions ---
export async function fetchRegions(commodity?: string): Promise<MarketRegion[]> {
  const params = commodity ? `?commodity=${commodity}` : '';
  return fetchWithAuth(`/api/market/regions${params}`);
}

export async function fetchLatestPrices(commodity?: string): Promise<MarketPriceLatest[]> {
  const params = commodity ? `?commodity=${commodity}` : '';
  return fetchWithAuth(`/api/market/prices/latest${params}`);
}

export async function fetchProjectConfig(projectId: string): Promise<ProjectMarketConfig[]> {
  return fetchWithAuth(`/api/market/config/${projectId}`);
}

export async function saveProjectConfig(config: {
  farm_id: string;
  project_id: string;
  region_id: string;
  commodity: string;
  basis_pct: number;
  annual_variations: AnnualVariation[];
}): Promise<ProjectMarketConfig> {
  return fetchWithAuth('/api/market/config', {
    method: 'POST',
    body: JSON.stringify(config),
  });
}

export async function fetchAllConfigs(): Promise<ProjectMarketConfig[]> {
  return fetchWithAuth('/api/market/config/all');
}

export async function fetchProjections(
  regionId: string,
  basisPct: number = 0,
  years: number = 10
): Promise<PriceProjection[]> {
  return fetchWithAuth(
    `/api/market/projections/${regionId}?basis_pct=${basisPct}&years=${years}`
  );
}
