from rest_framework import serializers
from .models import *

class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Service
        fields = ["id", "title", "description", "icon", "order"]


class ServiceLineSerializer(serializers.ModelSerializer):
    services = ServiceSerializer(many=True, read_only=True)

    class Meta:
        model  = ServiceLine
        fields = ["id", "name", "slug", "description", "icon", "color", "order", "services"]
