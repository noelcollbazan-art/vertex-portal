from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProjectViewSet, CategoryViewSet, TechnologyViewSet

router = DefaultRouter()
router.register(r"categories",   CategoryViewSet,   basename="category")
router.register(r"technologies", TechnologyViewSet, basename="technology")
router.register(r"",             ProjectViewSet,    basename="project")
# IMPORTANTE: el router vacío "" debe ir ÚLTIMO
# para que /categories/ no sea interceptado como un slug de proyecto

urlpatterns = [path("", include(router.urls))]
