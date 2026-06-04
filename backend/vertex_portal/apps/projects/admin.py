from django.contrib import admin
from .models import Category, Technology, Project, ProjectImage  # noqa


class ProjectImageInline(admin.TabularInline):
    """Galería de imágenes editable dentro del formulario del proyecto."""
    model   = ProjectImage
    extra   = 2
    fields  = ("image", "caption", "order")


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display   = ("title", "category", "status", "is_featured", "order", "created_at")
    list_filter    = ("status", "category", "is_featured")
    search_fields  = ("title", "summary")
    prepopulated_fields = {"slug": ("title",)}
    filter_horizontal   = ("technologies",)
    inlines        = [ProjectImageInline]
    fieldsets = (
        ("Información básica", {
            "fields": ("title", "slug", "summary", "description", "category", "technologies")
        }),
        ("Estado y fechas", {
            "fields": ("status", "start_date", "end_date")
        }),
        ("Multimedia", {
            "fields": ("cover_image", "demo_url", "repo_url", "video_url")
        }),
        ("Configuración", {
            "fields": ("is_featured", "order")
        }),
    )


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    prepopulated_fields = {"slug": ("name",)}
    list_display = ("name", "slug")


@admin.register(Technology)
class TechnologyAdmin(admin.ModelAdmin):
    list_display = ("name", "color")