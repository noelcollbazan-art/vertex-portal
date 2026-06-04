from django.db import models
from django.utils.text import slugify


class NewsPost(models.Model):
    """Noticia o publicación institucional del Centro VERTEX."""

    title       = models.CharField("Título",       max_length=250)
    slug        = models.SlugField("Slug URL",      max_length=270, unique=True, blank=True)
    excerpt     = models.CharField("Extracto",     max_length=350)
    body        = models.TextField("Contenido")
    cover_image = models.ImageField("Imagen portada", upload_to="news/covers/", null=True, blank=True)
    tags        = models.CharField("Etiquetas (CSV)", max_length=200, blank=True)
    is_published = models.BooleanField("Publicado", default=False)
    published_at = models.DateTimeField("Publicado en", null=True, blank=True)
    created_at   = models.DateTimeField(auto_now_add=True)
    updated_at   = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name        = "Noticia"
        verbose_name_plural = "Noticias"
        ordering            = ["-published_at"]

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title
