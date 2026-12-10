"""
URL configuration for pms_backend project.
"""
from django.conf import settings
from django.contrib import admin
from django.http import HttpResponse, JsonResponse
from django.urls import path, include, re_path


def spa_index(request, resource=''):
    """Serve the built React SPA index.html for frontend routes, or API status if unbuilt."""
    index_file = settings.FRONTEND_DIST_DIR / 'index.html'
    if index_file.is_file():
        response = HttpResponse(index_file.read_bytes(), content_type='text/html; charset=utf-8')
        response['Cache-Control'] = 'no-cache, no-store, must-revalidate'
        return response
    return JsonResponse({
        'status': 'running',
        'service': 'V.S.B. Placement Management System API',
        'health': '/api/health/',
    })


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('placements.urls')),
    re_path(r'^(?!api/|admin/|static/).*$', spa_index, name='spa-index'),
]
