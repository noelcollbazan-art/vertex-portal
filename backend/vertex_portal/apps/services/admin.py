from django.contrib import admin  # noqa# noqa
from .models import Service, ServiceLine
class ServiceInline(admin.TabularInline):
    model  = Service
    extra  = 2
    fields = ("title", "description", "icon", "is_active", "order")


@admin.register(ServiceLine)
class ServiceLineAdmin(admin.ModelAdmin):
    prepopulated_fields = {"slug": ("name",)}
    list_display        = ("name", "color", "order")
    inlines             = [ServiceInline]