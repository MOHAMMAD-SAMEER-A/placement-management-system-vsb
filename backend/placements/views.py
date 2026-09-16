from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.decorators import action, api_view
from django.db.models import Q, Avg, Max, Count
from decimal import Decimal
from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User

from .models import StudentPlacement, CompanyDrive, PlacementStatusChoices, DepartmentChoices
from .serializers import StudentPlacementSerializer, CompanyDriveSerializer


class StudentPlacementViewSet(viewsets.ModelViewSet):
    """
    CRUD ViewSet for Student Placement Records with search, filter, sorting, and statistical metrics.
    """
    queryset = StudentPlacement.objects.all()
    serializer_class = StudentPlacementSerializer

    def get_queryset(self):
        qs = StudentPlacement.objects.all()
        params = self.request.query_params

        search = params.get('search', '').strip()
        if search:
            qs = qs.filter(
                Q(full_name__icontains=search) |
                Q(register_number__icontains=search) |
                Q(company_name__icontains=search) |
                Q(email__icontains=search) |
                Q(phone__icontains=search)
            )

        department = params.get('department', '').strip()
        if department and department.lower() != 'all':
            qs = qs.filter(department__iexact=department)

        placement_status = params.get('placement_status', '').strip()
        if placement_status and placement_status.lower() != 'all':
            qs = qs.filter(placement_status__iexact=placement_status)

        ordering = params.get('ordering', '-created_at').strip()
        allowed_orderings = [
            'created_at', '-created_at',
            'full_name', '-full_name',
            'register_number', '-register_number',
            'cgpa', '-cgpa',
            'package_lpa', '-package_lpa',
            'offer_date', '-offer_date'
        ]
        if ordering in allowed_orderings:
            qs = qs.order_by(ordering)
        else:
            qs = qs.order_by('-created_at')

        return qs

    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """
        Computes analytical dashboard KPI metrics for the Training & Placement Cell.
        """
        all_students = StudentPlacement.objects.all()
        total_students = all_students.count()

        placed_students = all_students.filter(placement_status=PlacementStatusChoices.PLACED)
        total_placed = placed_students.count()
        
        in_process_count = all_students.filter(placement_status=PlacementStatusChoices.IN_PROCESS).count()
        unplaced_count = all_students.filter(placement_status=PlacementStatusChoices.UNPLACED).count()
        higher_studies_count = all_students.filter(placement_status=PlacementStatusChoices.HIGHER_STUDIES).count()

        placement_percentage = (
            round((total_placed / total_students * 100), 1) if total_students > 0 else 0.0
        )

        placed_packages = placed_students.values_list('package_lpa', flat=True)
        avg_package = float(placed_students.aggregate(Avg('package_lpa'))['package_lpa__avg'] or 0.0)
        highest_package = float(placed_students.aggregate(Max('package_lpa'))['package_lpa__max'] or 0.0)

        # Department-wise breakdown
        dept_stats = []
        for dept in DepartmentChoices.values:
            dept_total = all_students.filter(department=dept).count()
            dept_placed = all_students.filter(department=dept, placement_status=PlacementStatusChoices.PLACED).count()
            dept_pct = round((dept_placed / dept_total * 100), 1) if dept_total > 0 else 0.0
            dept_stats.append({
                "department": dept,
                "total": dept_total,
                "placed": dept_placed,
                "percentage": dept_pct
            })

        return Response({
            "status": "success",
            "data": {
                "total_students": total_students,
                "total_placed": total_placed,
                "total_in_process": in_process_count,
                "total_unplaced": unplaced_count,
                "total_higher_studies": higher_studies_count,
                "placement_percentage": placement_percentage,
                "average_package_lpa": round(avg_package, 2),
                "highest_package_lpa": round(highest_package, 2),
                "department_stats": dept_stats
            }
        }, status=status.HTTP_200_OK)


class CompanyDriveViewSet(viewsets.ModelViewSet):
    """
    CRUD ViewSet for Company Drives.
    """
    queryset = CompanyDrive.objects.all().order_by('company_name')
    serializer_class = CompanyDriveSerializer


@api_view(['POST'])
def auth_login(request):
    """
    Authentication handler for TPO Admin and Coordinator.
    Supports pre-configured demo login (admin / vsb@placement2026) and Coordinator login.
    """
    username = request.data.get('username', '').strip()
    password = request.data.get('password', '').strip()

    # Pre-configured demo credentials or standard Django users
    if (username == 'admin' and password == 'vsb@placement2026') or \
       (username == 'coordinator' and password == 'vsb@coord2026'):
        role = 'TPO Admin' if username == 'admin' else 'Department Coordinator'
        return Response({
            "status": "success",
            "message": f"Successfully authenticated as {role}.",
            "user": {
                "username": username,
                "name": "Prof. TPO Officer" if username == 'admin' else "Dept Placement Coordinator",
                "role": role,
                "token": f"vsb-demo-auth-token-{username}-2026"
            }
        }, status=status.HTTP_200_OK)

    # Check against Django DB users
    user = authenticate(username=username, password=password)
    if user is not None:
        return Response({
            "status": "success",
            "message": "Authentication successful.",
            "user": {
                "username": user.username,
                "name": user.get_full_name() or user.username,
                "role": "TPO Admin" if user.is_staff else "Department Coordinator",
                "token": f"vsb-db-token-{user.id}"
            }
        }, status=status.HTTP_200_OK)

    return Response({
        "status": "error",
        "message": "Invalid username or password. Demo credentials: admin / vsb@placement2026",
        "errors": {"credentials": ["Invalid username or password."]}
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def health_check(request):
    """
    System Health & Diagnostic Check
    """
    return Response({
        "status": "healthy",
        "institution": "V.S.B. Engineering College",
        "service": "Placement Management System REST API",
        "version": "1.0.0"
    }, status=status.HTTP_200_OK)
