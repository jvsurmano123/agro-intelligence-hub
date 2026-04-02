from pydantic import BaseModel, Field
from enum import Enum
from datetime import date, datetime
from typing import Optional
from uuid import UUID


class CommodityType(str, Enum):
    BOI = "BOI"
    SOJA = "SOJA"
    MILHO = "MILHO"


# --- Market Regions ---
class MarketRegionOut(BaseModel):
    id: UUID
    name: str
    state_code: str
    cepea_id: str
    commodity: CommodityType
    unit: str
    is_active: bool


# --- Market Prices ---
class MarketPriceOut(BaseModel):
    id: UUID
    region_id: UUID
    price_brl: float
    date: date
    scraped_at: datetime


class MarketPriceLatest(BaseModel):
    region_name: str
    state_code: str
    commodity: CommodityType
    unit: str
    price_brl: float
    date: date


# --- Project Market Config ---
class AnnualVariation(BaseModel):
    year: int = Field(ge=1, le=15)
    variation_pct: float = Field(ge=-100, le=500)


class ProjectMarketConfigCreate(BaseModel):
    farm_id: UUID
    project_id: UUID
    region_id: UUID
    commodity: CommodityType
    basis_pct: float = Field(default=0, ge=-100, le=100)
    annual_variations: list[AnnualVariation] = Field(default_factory=list)


class ProjectMarketConfigOut(BaseModel):
    id: UUID
    project_id: UUID
    farm_id: UUID
    region_id: UUID
    commodity: CommodityType
    basis_pct: float
    annual_variations: list[AnnualVariation]
    created_at: datetime
    updated_at: datetime


class ProjectMarketConfigUpdate(BaseModel):
    region_id: Optional[UUID] = None
    basis_pct: Optional[float] = Field(default=None, ge=-100, le=100)
    annual_variations: Optional[list[AnnualVariation]] = None


# --- Projection Response ---
class PriceProjection(BaseModel):
    year: int
    base_price: float
    basis_adjusted: float
    variation_pct: float
    projected_price: float
