from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from drf_spectacular.utils import extend_schema
from .serializers import *

class ContactMessageView(APIView):
    """
    POST /api/v1/contact/
    Recibe el mensaje, lo almacena y envía notificación por correo al administrador.
    Endpoint público — no requiere autenticación.
    """

    permission_classes = [AllowAny]

    @extend_schema(
        request=ContactMessageSerializer,
        responses={201: {"description": "Mensaje enviado correctamente."}},
        summary="Enviar mensaje de contacto",
    )
    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        if serializer.is_valid():
            msg = serializer.save()

            # Enviar correo de notificación al administrador
            try:
                send_mail(
                    subject=f"[VERTEX] Nuevo mensaje: {msg.subject}",
                    message=(
                        f"De: {msg.name} <{msg.email}>\n\n"
                        f"Asunto: {msg.subject}\n\n"
                        f"Mensaje:\n{msg.message}"
                    ),
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[settings.CONTACT_EMAIL_RECIPIENT],
                    fail_silently=True,   # No bloquea la respuesta si falla el correo
                )
            except Exception:
                # El mensaje quedó guardado; el correo es secundario
                pass

            return Response(
                {"detail": "Mensaje recibido. Nos pondremos en contacto pronto."},
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
