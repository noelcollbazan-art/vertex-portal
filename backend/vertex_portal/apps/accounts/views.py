
from rest_framework_simplejwt.views import (  # noqa
    TokenObtainPairView,
    TokenRefreshView,
    TokenVerifyView,
)
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from drf_spectacular.utils import extend_schema

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Añade datos del usuario al payload del token."""

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["username"]   = user.username
        token["email"]      = user.email
        token["is_staff"]   = user.is_staff
        return token


@extend_schema(summary="Obtener par de tokens JWT (login)")
class LoginView(TokenObtainPairView):
    """
    POST /api/v1/auth/login/
    Devuelve access_token y refresh_token para el administrador.
    """
    serializer_class = CustomTokenObtainPairSerializer


@extend_schema(summary="Renovar access token")
class RefreshView(TokenRefreshView):
    """POST /api/v1/auth/refresh/"""


@extend_schema(summary="Verificar validez de token")
class VerifyView(TokenVerifyView):
    """POST /api/v1/auth/verify/"""
