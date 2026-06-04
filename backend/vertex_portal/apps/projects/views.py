from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema, extend_schema_view

from .models import Category, Technology, Project
from .serializers import (
    CategorySerializer,
    TechnologySerializer,
    ProjectListSerializer,
    ProjectDetailSerializer,
)


@extend_schema_view(
    list=extend_schema(
        summary="Listar proyectos",
        description="Retorna el listado paginado de proyectos. "
                    "Permite filtrar por categoría, estado y tecnología.",
    ),
    retrieve=extend_schema(
        summary="Detalle de proyecto",
        description="Retorna la información completa de un proyecto por su slug.",
    ),
)
class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet de solo lectura para el portafolio de proyectos.
    - list    → GET /api/v1/projects/
    - retrieve → GET /api/v1/projects/{slug}/
    - featured → GET /api/v1/projects/featured/
    """

    queryset = Project.objects.select_related("category").prefetch_related(
        "technologies", "images"
    )
    lookup_field = "slug"                        # Usa slug en lugar de PK en la URL

    # Filtros disponibles
    filter_backends  = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ["category__slug", "status", "technologies__name"]
    search_fields    = ["title", "summary", "description"]
    ordering_fields  = ["order", "created_at"]
    ordering         = ["order"]

    def get_serializer_class(self):
        """Usa el serializer compacto para el listado y el completo para el detalle."""
        if self.action == "retrieve":
            return ProjectDetailSerializer
        return ProjectListSerializer

    @extend_schema(summary="Proyectos destacados en portada")
    @action(detail=False, methods=["get"], url_path="featured")
    def featured(self, request):
        """Retorna los proyectos marcados como destacados para la landing page."""
        qs = self.get_queryset().filter(is_featured=True)
        serializer = ProjectListSerializer(qs, many=True, context={"request": request})
        return Response(serializer.data)


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """Listado y detalle de categorías de proyectos."""
    queryset         = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field     = "slug"


class TechnologyViewSet(viewsets.ReadOnlyModelViewSet):
    """Listado de tecnologías usadas en proyectos."""
    queryset         = Technology.objects.all()
    serializer_class = TechnologySerializer