from rest_framework import viewsets
from .serializers import *

class ServiceLineViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/v1/services/       → líneas con sus servicios anidados
    GET /api/v1/services/{slug}/ → línea específica
    """
    queryset         = ServiceLine.objects.prefetch_related("services")
    serializer_class = ServiceLineSerializer
    lookup_field     = "slug"
