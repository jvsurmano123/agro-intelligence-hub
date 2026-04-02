from fastapi import APIRouter, Depends, HTTPException, Query
from uuid import UUID
from app.api.deps import get_current_user, get_current_consultant
from app.services.market_service import MarketService
from app.services.cepea_scraper import scrape_cepea_prices
from app.schemas.market import (
    MarketRegionOut, MarketPriceLatest, ProjectMarketConfigCreate,
    ProjectMarketConfigOut, ProjectMarketConfigUpdate, PriceProjection,
    AnnualVariation, CommodityType
)

router = APIRouter(prefix="/market", tags=["market"])


@router.get("/regions", response_model=list[MarketRegionOut])
def list_regions(
    commodity: CommodityType | None = None,
    user: dict = Depends(get_current_user)
):
    """List available CEPEA regional reference points."""
    svc = MarketService()
    return svc.list_regions(commodity=commodity.value if commodity else None)


@router.get("/prices/latest", response_model=list[MarketPriceLatest])
def get_latest_prices(
    commodity: CommodityType | None = None,
    user: dict = Depends(get_current_user)
):
    """Get latest prices per region. Falls back to most recent available date."""
    svc = MarketService()
    return svc.get_latest_prices(commodity=commodity.value if commodity else None)


@router.get("/config/all", response_model=list[ProjectMarketConfigOut])
def list_all_configs(user: dict = Depends(get_current_user)):
    """List all market configs accessible to the current user."""
    svc = MarketService()
    return svc.list_all_configs(user_id=user.get("sub"))


@router.get("/config/{project_id}", response_model=list[ProjectMarketConfigOut])
def get_project_config(
    project_id: UUID,
    user: dict = Depends(get_current_user)
):
    """Get market configuration for a project."""
    svc = MarketService()
    return svc.get_project_config(project_id)


@router.post("/config", response_model=ProjectMarketConfigOut)
def save_project_config(
    config: ProjectMarketConfigCreate,
    user: dict = Depends(get_current_consultant)
):
    """Save/update market config. Requires consultant role."""
    svc = MarketService()
    return svc.save_project_config(config, user_id=user.get("sub"))


@router.post("/config/inherit", response_model=list[ProjectMarketConfigOut])
def inherit_config(
    farm_id: UUID,
    new_project_id: UUID,
    user: dict = Depends(get_current_consultant)
):
    """Clone market configs from previous project of same farm."""
    svc = MarketService()
    return svc.inherit_config_from_previous(farm_id, new_project_id, user.get("sub"))


@router.get("/projections/{region_id}", response_model=list[PriceProjection])
def get_projections(
    region_id: UUID,
    basis_pct: float = Query(default=0, ge=-100, le=100),
    years: int = Query(default=10, ge=1, le=15),
    user: dict = Depends(get_current_user)
):
    """Calculate price projections for a region with basis and variations."""
    svc = MarketService()
    return svc.calculate_projections(
        region_id=region_id,
        basis_pct=basis_pct,
        annual_variations=[],
        years=years
    )


@router.post("/scrape", response_model=dict)
async def trigger_scrape(user: dict = Depends(get_current_consultant)):
    """Manually trigger CEPEA price scraping. Consultant only."""
    results = await scrape_cepea_prices()
    return {"status": "completed", "results": results}
