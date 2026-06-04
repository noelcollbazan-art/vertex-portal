from django.db import models
from django.core.mail import send_mail
from django.conf import settings


class ContactMessage(models.Model):
    """Mensaje enviado desde el formulario de contacto del portal."""

    STATUS_CHOICES = [
        ("pending",  "Pendiente"),
        ("read",     "Leído"),
        ("replied",  "Respondido"),
    ]

    name       = models.CharField("Nombre",   max_length=150)
    email      = models.EmailField("Correo")
    subject    = models.CharField("Asunto",   max_length=250)
    message    = models.TextField("Mensaje")
    status     = models.CharField(
        "Estado", max_length=20, choices=STATUS_CHOICES, default="pending"
    )
    created_at = models.DateTimeField("Enviado en", auto_now_add=True)

    class Meta:
        verbose_name        = "Mensaje de Contacto"
        verbose_name_plural = "Mensajes de Contacto"
        ordering            = ["-created_at"]

    def __str__(self):
        return f"{self.name} — {self.subject}"
