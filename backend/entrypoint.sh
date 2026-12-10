#!/usr/bin/env sh
set -eu

python manage.py migrate --noinput
python -c "
import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'pms_backend.settings')
django.setup()
from placements.models import StudentPlacement
if StudentPlacement.objects.count() == 0:
    from seed_db import seed_database
    seed_database()
"

exec gunicorn pms_backend.wsgi:application \
    --bind "0.0.0.0:${PORT:-8000}" \
    --workers "${WEB_CONCURRENCY:-2}" \
    --timeout 120
