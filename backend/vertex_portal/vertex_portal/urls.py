"""
VERTEX Portal — Configuración Central de URLs
=============================================
Agrupa todas las rutas de la API v1 y expone la documentación OpenAPI.
"""

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularSwaggerView,
    SpectacularRedocView,
)

# ─────────────────────────────────────────────
# Prefijo global de la API
# ─────────────────────────────────────────────
API_V1 = "api/v1/"

urlpatterns = [
    # ── Admin de Django ────────────────────────
    path("admin/", admin.site.urls),

    # ── Módulos de la API ──────────────────────
    path(API_V1 + "projects/",  include("apps.projects.urls")),
    path(API_V1 + "news/",      include("apps.news.urls")),
    path(API_V1 + "team/",      include("apps.team.urls")),
    path(API_V1 + "services/",  include("apps.services.urls")),
    path(API_V1 + "contact/",   include("apps.contact.urls")),
    path(API_V1 + "auth/",      include("apps.accounts.urls")),

    # ── Documentación OpenAPI / Swagger ───────
    path("api/schema/",         SpectacularAPIView.as_view(),        name="schema"),
    path("api/docs/swagger/",   SpectacularSwaggerView.as_view(url_name="schema"), name="swagger-ui"),
    path("api/docs/redoc/",     SpectacularRedocView.as_view(url_name="schema"),   name="redoc"),
]

# Servir archivos multimedia en desarrollo
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)