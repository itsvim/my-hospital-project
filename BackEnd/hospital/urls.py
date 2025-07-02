from django.urls import path
from .views import get_district_data

urlpatterns = [
    path('district/<str:district_name>/', get_district_data),
]