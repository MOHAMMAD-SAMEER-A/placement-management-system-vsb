#!/usr/bin/env bash
set -o errexit

pip install -r requirements.txt
python manage.py collectstatic --no-input
python manage.py migrate --no-input

python -c "
import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'pms_backend.settings')
django.setup()
from placements.models import StudentPlacement
if StudentPlacement.objects.count() == 0:
    from seed_db import seed_database
    seed_database()
"
