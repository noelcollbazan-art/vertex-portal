from rest_framework import serializers
from .models import *

class TeamMemberSerializer(serializers.ModelSerializer):
    photo_url    = serializers.SerializerMethodField()
    role_display = serializers.CharField(source="get_role_display", read_only=True)

    class Meta:
        model  = TeamMember
        fields = [
            "id", "name", "role", "role_display", "specialty",
            "bio", "photo_url", "email", "linkedin", "github", "order",
        ]

    def get_photo_url(self, obj):
        req = self.context.get("request")
        if obj.photo and req:
            return req.build_absolute_uri(obj.photo.url)
        return None
