"""
VERTEX Portal — Modelos del Portafolio de Proyectos
====================================================
RF03 — Listado de proyectos con filtrado por categoría/tecnología.
RF04 — Página de detalle con recursos multimedia.
"""

from django.db import models
from django.utils.text import slugify


class Category(models.Model):
    """
    Categoría de un proyecto.
    Ejemplos: 'Informática Industrial', 'Videojuegos y XR'.
    """
    name = models.CharField("Nombre", max_length=100, unique=True)
    slug = models.SlugField("Slug URL", max_length=120, unique=True, blank=True)
    description = models.TextField("Descripción", blank=True)
    icon = models.CharField(
        "Icono (nombre clase CSS / emoji)", max_length=60, blank=True
    )

    class Meta:
        verbose_name = "Categoría"
        verbose_name_plural = "Categorías"
        ordering = ["name"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Technology(models.Model):
    """Tecnología utilizada en uno o varios proyectos (Three.js, Unity, PLC…)."""
    name  = models.CharField("Nombre", max_length=80, unique=True)
    icon  = models.CharField("Icono / Logotipo URL", max_length=255, blank=True)
    color = models.CharField("Color hex badge", max_length=7, default="#6366f1")

    class Meta:
        verbose_name = "Tecnología"
        verbose_name_plural = "Tecnologías"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Project(models.Model):
    """
    Proyecto del Centro VERTEX.
    Puede pertenecer a una categoría e incluir múltiples tecnologías e imágenes.
    """

    STATUS_CHOICES = [
        ("in_progress", "En Desarrollo"),
        ("completed",   "Completado"),
        ("paused",      "Pausado"),
    ]

    # ── Información básica ─────────────────────
    title       = models.CharField("Título", max_length=200)
    slug        = models.SlugField("Slug URL", max_length=220, unique=True, blank=True)
    summary     = models.CharField("Resumen corto", max_length=300)
    description = models.TextField("Descripción completa")

    # ── Clasificación ──────────────────────────
    category    = models.ForeignKey(
        Category,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name="projects",
        verbose_name="Categoría",
    )
    technologies = models.ManyToManyField(
        Technology,
        blank=True,
        related_name="projects",
        verbose_name="Tecnologías",
    )

    # ── Estado y fechas ────────────────────────
    status      = models.CharField(
        "Estado", max_length=20, choices=STATUS_CHOICES, default="in_progress"
    )
    start_date  = models.DateField("Fecha inicio", null=True, blank=True)
    end_date    = models.DateField("Fecha fin",    null=True, blank=True)

    # ── Multimedia ─────────────────────────────
    cover_image = models.ImageField(
        "Imagen de portada", upload_to="projects/covers/", null=True, blank=True
    )
    demo_url    = models.URLField("URL Demo", blank=True)
    repo_url    = models.URLField("Repositorio", blank=True)
    video_url   = models.URLField("Video (YouTube embed)", blank=True)

    # ── Visibilidad y orden ────────────────────
    is_featured  = models.BooleanField("Destacado en portada", default=False)
    order        = models.PositiveIntegerField("Orden de visualización", default=0)

    # ── Auditoría ──────────────────────────────
    created_at  = models.DateTimeField("Creado en",       auto_now_add=True)
    updated_at  = models.DateTimeField("Actualizado en",  auto_now=True)

    class Meta:
        verbose_name = "Proyecto"
        verbose_name_plural = "Proyectos"
        ordering = ["order", "-created_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title


class ProjectImage(models.Model):
    """Galería de imágenes adicionales para un proyecto."""
    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name="images",
        verbose_name="Proyecto",
    )
    image   = models.ImageField("Imagen", upload_to="projects/gallery/")
    caption = models.CharField("Descripción", max_length=200, blank=True)
    order   = models.PositiveIntegerField("Orden", default=0)

    class Meta:
        verbose_name = "Imagen del Proyecto"
        verbose_name_plural = "Imágenes del Proyecto"
        ordering = ["order"]

    def __str__(self):
        return f"Imagen {self.order} — {self.project.title}"