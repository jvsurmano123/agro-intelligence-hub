from uuid import UUID
from app.core.supabase_client import get_supabase
from app.schemas.market import (
    MarketRegionOut, MarketPriceLatest, ProjectMarketConfigCreate,
    ProjectMarketConfigOut, PriceProjection, AnnualVariation
)


class MarketService:
    """Service layer for market data operations.
    
    Handles region queries, price lookups, projection calculations,
    config persistence, and config inheritance between projects.
    """

    def __init__(self):
        self.db = get_supabase()

    def list_regions(self, commodity: str | None = None) -> list[MarketRegionOut]:
        query = self.db.table("market_regions").select("*").eq("is_active", True)
        if commodity:
            query = query.eq("commodity", commodity)
        resp = query.execute()
        return [MarketRegionOut(**r) for r in (resp.data or [])]

    def get_latest_prices(self, commodity: str | None = None) -> list[MarketPriceLatest]:
        """Return latest price per region, with fallback to most recent available date."""
        return self._get_latest_prices_fallback(commodity)

    def _get_latest_prices_fallback(self, commodity: str | None) -> list[MarketPriceLatest]:
        """Get latest prices using Supabase table queries."""
        regions_q = self.db.table("market_regions").select("*").eq("is_active", True)
        if commodity:
            regions_q = regions_q.eq("commodity", commodity)
        regions = regions_q.execute().data or []

        result = []
        for region in regions:
            price_resp = (self.db.table("market_prices")
                .select("*")
                .eq("region_id", region["id"])
                .order("date", desc=True)
                .limit(1)
                .execute())
            if price_resp.data:
                p = price_resp.data[0]
                result.append(MarketPriceLatest(
                    region_name=region["name"],
                    state_code=region["state_code"],
                    commodity=region["commodity"],
                    unit=region["unit"],
                    price_brl=p["price_brl"],
                    date=p["date"]
                ))
        return result

    def get_project_config(self, project_id: UUID) -> list[ProjectMarketConfigOut]:
        resp = (self.db.table("project_market_configs")
            .select("*")
            .eq("project_id", str(project_id))
            .execute())
        return [ProjectMarketConfigOut(**r) for r in (resp.data or [])]

    def list_all_configs(self, user_id: str | None = None) -> list[ProjectMarketConfigOut]:
        """List all market configs accessible to the current user.

        Since project ownership is not fully implemented until Phase 3,
        returns all configs as a simple list. Later this will filter by user ownership.
        """
        resp = (self.db.table("project_market_configs")
            .select("*")
            .order("created_at", desc=True)
            .execute())
        return [ProjectMarketConfigOut(**r) for r in (resp.data or [])]

    def save_project_config(self, config: ProjectMarketConfigCreate, user_id: str) -> ProjectMarketConfigOut:
        data = config.model_dump(mode="json")
        data["created_by"] = user_id
        data["project_id"] = str(data["project_id"])
        data["farm_id"] = str(data["farm_id"])
        data["region_id"] = str(data["region_id"])
        data["annual_variations"] = [v.model_dump() for v in config.annual_variations]

        resp = (self.db.table("project_market_configs")
            .upsert(data, on_conflict="project_id,commodity")
            .execute())
        return ProjectMarketConfigOut(**(resp.data[0]))

    def calculate_projections(
        self, region_id: UUID, basis_pct: float,
        annual_variations: list[AnnualVariation], years: int = 10
    ) -> list[PriceProjection]:
        """
        Calculate projected prices:
        Year 1: P_anchor * (1 + basis_pct/100)
        Year N: P_prev * (1 + variation_year_n/100)
        """
        # Get latest price for region
        price_resp = (self.db.table("market_prices")
            .select("price_brl")
            .eq("region_id", str(region_id))
            .order("date", desc=True)
            .limit(1)
            .execute())

        if not price_resp.data:
            return []

        anchor = float(price_resp.data[0]["price_brl"])
        variations_map = {v.year: v.variation_pct for v in annual_variations}

        projections = []
        current_price = anchor

        for year in range(1, years + 1):
            variation = variations_map.get(year, 0.0)
            if year == 1:
                basis_adjusted = anchor * (1 + basis_pct / 100)
                projected = basis_adjusted * (1 + variation / 100)
            else:
                basis_adjusted = current_price
                projected = current_price * (1 + variation / 100)

            projections.append(PriceProjection(
                year=year,
                base_price=anchor if year == 1 else current_price,
                basis_adjusted=basis_adjusted,
                variation_pct=variation,
                projected_price=round(projected, 4)
            ))
            current_price = projected

        return projections

    def inherit_config_from_previous(self, farm_id: UUID, new_project_id: UUID, user_id: str) -> list[ProjectMarketConfigOut]:
        """Clone market configs from the most recent project of the same farm."""
        existing = (self.db.table("project_market_configs")
            .select("*")
            .eq("farm_id", str(farm_id))
            .neq("project_id", str(new_project_id))
            .order("created_at", desc=True)
            .execute())

        if not existing.data:
            return []

        # Group by commodity — take latest for each
        seen_commodities = set()
        configs_to_clone = []
        for cfg in existing.data:
            if cfg["commodity"] not in seen_commodities:
                seen_commodities.add(cfg["commodity"])
                configs_to_clone.append(cfg)

        cloned = []
        for cfg in configs_to_clone:
            new_cfg = {
                "project_id": str(new_project_id),
                "farm_id": str(farm_id),
                "region_id": cfg["region_id"],
                "commodity": cfg["commodity"],
                "basis_pct": cfg["basis_pct"],
                "annual_variations": cfg["annual_variations"],
                "created_by": user_id
            }
            resp = self.db.table("project_market_configs").insert(new_cfg).execute()
            if resp.data:
                cloned.append(ProjectMarketConfigOut(**(resp.data[0])))

        return cloned
