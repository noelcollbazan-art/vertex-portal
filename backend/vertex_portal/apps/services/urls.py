from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ServiceLineViewSet

router = DefaultRouter()
router.register(r"", ServiceLineViewSet, basename="service")

urlpatterns = [path("", include(router.urls))]
