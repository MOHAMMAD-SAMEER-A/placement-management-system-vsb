from django.contrib import admin
from .models import StudentPlacement, CompanyDrive

@admin.register(StudentPlacement)
class StudentPlacementAdmin(admin.ModelAdmin):
    list_display = ('register_number', 'full_name', 'department', 'cgpa', 'placement_status', 'company_name', 'package_lpa', 'offer_date')
    list_filter = ('department', 'placement_status', 'offer_date')
    search_fields = ('register_number', 'full_name', 'company_name', 'email', 'phone')
    ordering = ('-created_at',)

@admin.register(CompanyDrive)
class CompanyDriveAdmin(admin.ModelAdmin):
    list_display = ('company_name', 'industry_sector', 'eligibility_cgpa', 'created_at')
    search_fields = ('company_name', 'industry_sector')
