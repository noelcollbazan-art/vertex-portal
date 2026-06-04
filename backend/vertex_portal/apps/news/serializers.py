from rest_framework import serializers  # noqa
from .models import *

class NewsListSerializer(serializers.ModelSerializer):
    cover_image_url = serializers.SerializerMethodField()

    class Meta:
        model  = NewsPost
        fields = ["id", "title", "slug", "excerpt", "cover_image_url",
                  "tags", "published_at"]

    def get_cover_image_url(self, obj):
        req = self.context.get("request")
        if obj.cover_image and req:
            return req.build_absolute_uri(obj.cover_image.url)
        return None


class NewsDetailSerializer(serializers.ModelSerializer):
    cover_image_url = serializers.SerializerMethodField()

    class Meta:
        model  = NewsPost
        fields = ["id", "title", "slug", "excerpt", "body",
                  "cover_image_url", "tags", "published_at", "updated_at"]

    def get_cover_image_url(self, obj):
        req = self.context.get("request")
        if obj.cover_image and req:
            return req.build_absolute_uri(obj.cover_image.url)
        return None
