from authlib.integrations.starlette_client import OAuth
from fastapi import APIRouter, Depends, HTTPException, Request
from fastapi.responses import RedirectResponse

from app.config import settings

router = APIRouter(prefix="/auth", tags=["auth"])

oauth = OAuth()
if settings.google_client_id:
    oauth.register(
        name="google",
        client_id=settings.google_client_id,
        client_secret=settings.google_client_secret,
        server_metadata_url="https://accounts.google.com/.well-known/openid-configuration",
        # Gmail send scope is added in milestone M4, not here.
        client_kwargs={"scope": "openid email profile"},
    )


def current_user(request: Request) -> dict:
    user = request.session.get("user")
    if not user:
        raise HTTPException(status_code=401, detail="Not signed in")
    return user


@router.get("/options")
async def options():
    return {
        "google": bool(settings.google_client_id and settings.google_client_secret),
        "dev_login": settings.allow_dev_login,
    }


@router.get("/google/login")
async def google_login(request: Request):
    if not hasattr(oauth, "google"):
        raise HTTPException(503, "Google OAuth is not configured")
    redirect_uri = f"{settings.backend_url}/api/v1/auth/google/callback"
    extra = {"hd": settings.google_workspace_domain} if settings.google_workspace_domain else {}
    return await oauth.google.authorize_redirect(request, redirect_uri, **extra)


@router.get("/google/callback")
async def google_callback(request: Request):
    if not hasattr(oauth, "google"):
        raise HTTPException(503, "Google OAuth is not configured")
    token = await oauth.google.authorize_access_token(request)
    info = token.get("userinfo") or {}
    domain = settings.google_workspace_domain
    if domain and info.get("hd") != domain:
        raise HTTPException(403, "This account is not in the allowed Workspace domain")
    request.session["user"] = {
        "email": info.get("email"),
        "name": info.get("name"),
        "picture": info.get("picture"),
        "provider": "google",
    }
    return RedirectResponse(settings.frontend_url)


@router.post("/dev-login")
async def dev_login(request: Request):
    if not settings.allow_dev_login:
        raise HTTPException(404)
    request.session["user"] = {"email": "dev@localhost", "name": "Local dev user", "picture": None, "provider": "dev"}
    return {"ok": True}


@router.post("/logout")
async def logout(request: Request):
    request.session.clear()
    return {"ok": True}


@router.get("/me")
async def me(user: dict = Depends(current_user)):
    return user
