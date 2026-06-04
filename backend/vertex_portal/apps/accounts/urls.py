from django.urls import path  # noqa
from .views import LoginView, RefreshView, VerifyView

urlpatterns = [
    path("login/",   LoginView.as_view(),   name="token_obtain"),
    path("refresh/", RefreshView.as_view(), name="token_refresh"),
    path("verify/",  VerifyView.as_view(),  name="token_verify"),
]


