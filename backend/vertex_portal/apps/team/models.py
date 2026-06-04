from django.db import models
class TeamMember(models.Model):
    """Miembro del equipo del Centro VERTEX."""

    ROLE_CHOICES = [
        ("director",    "Director"),
        ("researcher",  "Investigador"),
        ("developer",   "Desarrollador"),
        ("designer",    "Diseñador"),
        ("student",     "Estudiante"),
        ("collaborator","Colaborador"),
    ]

    name        = models.CharField("Nombre completo", max_length=150)
    role        = models.CharField("Rol", max_length=30, choices=ROLE_CHOICES)
    specialty   = models.CharField("Especialidad", max_length=150)
    bio         = models.TextField("Descripción breve", blank=True)
    photo       = models.ImageField("Foto", upload_to="team/photos/", null=True, blank=True)
    email       = models.EmailField("Correo", blank=True)
    linkedin    = models.URLField("LinkedIn", blank=True)
    github      = models.URLField("GitHub", blank=True)
    is_active   = models.BooleanField("Activo", default=True)
    order       = models.PositiveIntegerField("Orden", default=0)

    class Meta:
        verbose_name        = "Miembro del Equipo"
        verbose_name_plural = "Equipo de Trabajo"
        ordering            = ["order", "name"]

    def __str__(self):
        return f"{self.name} — {self.get_role_display()}"
