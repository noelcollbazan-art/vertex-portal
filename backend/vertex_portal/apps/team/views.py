from rest_framework import viewsets, filters # noqa
from .models import *
from .serializers import TeamMemberSerializer

class TeamMemberViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/v1/team/     → listado completo del equipo activo
    GET /api/v1/team/{id}/ → detalle de un miembro
    """
    queryset         = TeamMember.objects.filter(is_active=True)
    serializer_class = TeamMemberSerializer
    filter_backends  = [filters.SearchFilter]
    search_fields    = ["name", "specialty"]
