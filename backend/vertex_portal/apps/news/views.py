from rest_framework import viewsets, filters  # noqa
from .models import *
from .serializers import NewsListSerializer

class NewsPostViewSet(viewsets.ReadOnlyModelViewSet):
    """
    GET /api/v1/news/         → listado paginado de noticias publicadas
    GET /api/v1/news/{slug}/  → detalle de noticia
    """
    queryset     = NewsPost.objects.filter(is_published=True)
    lookup_field = "slug"
    filter_backends  = [filters.SearchFilter, filters.OrderingFilter]
    search_fields    = ["title", "excerpt", "tags"]
    ordering_fields  = ["published_at"]

    def get_serializer_class(self):
        if self.action == "retrieve":
            return NewsDetailSerializer
        return NewsListSerializer
