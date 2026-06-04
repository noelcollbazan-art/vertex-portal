from .base import *  # noqa

DEBUG = True

# En desarrollo el correo solo se imprime en la consola
EMAIL_BACKEND = "django.core.mail.backends.console.EmailBackend"
