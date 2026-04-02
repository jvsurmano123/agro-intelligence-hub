from supabase import create_client, Client
from app.core.config import settings

_client: Client | None = None


def get_supabase() -> Client:
    """Get or create a Supabase client using the service role key.
    
    Uses SERVICE_ROLE_KEY because backend operations (scraper, admin queries)
    need privileged access that bypasses RLS.
    """
    global _client
    if _client is None:
        _client = create_client(
            settings.SUPABASE_URL,
            settings.SUPABASE_SERVICE_ROLE_KEY
        )
    return _client
