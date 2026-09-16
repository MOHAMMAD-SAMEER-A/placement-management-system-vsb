from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import StudentPlacementViewSet, CompanyDriveViewSet, auth_login, health_check

router = DefaultRouter()
router.register(r'students', StudentPlacementViewSet, basename='student')
router.register(r'drives', CompanyDriveViewSet, basename='drive')

urlpatterns = [
    path('auth/login/', auth_login, name='auth-login'),
    path('health/', health_check, name='health-check'),
    path('', include(router.urls)),
]
