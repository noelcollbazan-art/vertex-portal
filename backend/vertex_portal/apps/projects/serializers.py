"""
VERTEX Portal — Serializadores del Portafolio
=============================================
Transforma modelos Django en JSON para la API REST.
Se exponen dos niveles de detalle:
  - ProjectListSerializer  → listado compacto (RF03)
  - ProjectDetailSerializer → página individual (RF04)
"""

from rest_framework import serializers
from .models import Category, Technology, Project, ProjectImage


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model  = Category
        fields = ["id", "name", "slug", "description", "icon"]


class TechnologySerializer(serializers.ModelSerializer):
    class Meta:
        model  = Technology
        fields = ["id", "name", "icon", "color"]


class ProjectImageSerializer(serializers.ModelSerializer):
    class Meta:
        model  = ProjectImage
        fields = ["id", "image", "caption", "order"]


class ProjectListSerializer(serializers.ModelSerializer):
    """
    Serialización compacta para el listado de proyectos.
    Incluye solo los datos necesarios para la tarjeta (card) en el frontend.
    """
    category        = CategorySerializer(read_only=True)
    technologies    = TechnologySerializer(many=True, read_only=True)
    # URL absoluta de la imagen de portada
    cover_image_url = serializers.SerializerMethodField()

    class Meta:
        model  = Project
        fields = [
            "id", "title", "slug", "summary",
            "category", "technologies",
            "cover_image_url", "status",
            "is_featured", "order",
        ]

    def get_cover_image_url(self, obj):
        """Devuelve la URL absoluta o None si no hay imagen."""
        request = self.context.get("request")
        if obj.cover_image and request:
            return request.build_absolute_uri(obj.cover_image.url)
        return None


class ProjectDetailSerializer(serializers.ModelSerializer):
    """
    Serialización completa para la página de detalle de un proyecto.
    Incluye galería de imágenes, tecnologías y recursos multimedia.
    """
    category        = CategorySerializer(read_only=True)
    technologies    = TechnologySerializer(many=True, read_only=True)
    images          = ProjectImageSerializer(many=True, read_only=True)
    cover_image_url = serializers.SerializerMethodField()

    class Meta:
        model  = Project
        fields = [
            "id", "title", "slug", "summary", "description",
            "category", "technologies",
            "status", "start_date", "end_date",
            "cover_image_url", "images",
            "demo_url", "repo_url", "video_url",
            "is_featured", "order",
            "created_at", "updated_at",
        ]

    def get_cover_image_url(self, obj):
        request = self.context.get("request")
        if obj.cover_image and request:
            return request.build_absolute_uri(obj.cover_image.url)
        return None