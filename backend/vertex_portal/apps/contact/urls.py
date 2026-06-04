from django.urls import path  # noqa
from .views import ContactMessageView  # type: ignore  # noqa

# En apps/contact/urls.py
urlpatterns = [
    path("", ContactMessageView.as_view(), name="contact"),
]
