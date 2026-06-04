from rest_framework import serializers  # noqa
from .models import *

class ContactMessageSerializer(serializers.ModelSerializer):
    """Valida y serializa el formulario de contacto entrante."""

    class Meta:
        model  = ContactMessage
        fields = ["id", "name", "email", "subject", "message"]
        # 'id' y 'status' son read-only; el visitante solo envía los 4 campos
        read_only_fields = ["id"]

    def validate_message(self, value):
        """Evita mensajes excesivamente cortos."""
        if len(value.strip()) < 20:
            raise serializers.ValidationError(
                "El mensaje debe tener al menos 20 caracteres."
            )
        return value
