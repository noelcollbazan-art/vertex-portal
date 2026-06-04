from django.contrib import admin  # noqa
from .models import TeamMember

@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display  = ("name", "role", "specialty", "is_active", "order")
    list_filter   = ("role", "is_active")
    search_fields = ("name", "specialty")
