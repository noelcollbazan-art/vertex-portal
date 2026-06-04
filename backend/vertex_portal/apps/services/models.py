from django.db import models

class ServiceLine(models.Model):
    """Línea de trabajo del centro (ej: XR, Industrial, Videojuegos)."""
    name        = models.CharField("Nombre", max_length=100, unique=True)
    slug        = models.SlugField(unique=True, blank=True)
    description = models.TextField(blank=True)
    icon        = models.CharField("Icono CSS/emoji", max_length=60, blank=True)
    color       = models.CharField("Color hex", max_length=7, default="#6366f1")
    order       = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name        = "Línea de Servicio"
        verbose_name_plural = "Líneas de Servicio"
        ordering            = ["order"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


class Service(models.Model):
    """Servicio específico dentro de una línea de trabajo."""
    line        = models.ForeignKey(
        ServiceLine, on_delete=models.CASCADE,
        related_name="services", verbose_name="Línea"
    )
    title       = models.CharField("Título",      max_length=200)
    description = models.TextField("Descripción")
    icon        = models.CharField("Icono",       max_length=60, blank=True)
    is_active   = models.BooleanField("Activo",   default=True)
    order       = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name        = "Servicio"
        verbose_name_plural = "Servicios"
        ordering            = ["order"]

    def __str__(self):
        return f"{self.line.name} / {self.title}"
