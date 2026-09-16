from rest_framework import serializers
from .models import StudentPlacement, CompanyDrive, DepartmentChoices, PlacementStatusChoices
from decimal import Decimal
import re

class CompanyDriveSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompanyDrive
        fields = '__all__'


class StudentPlacementSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentPlacement
        fields = [
            'id',
            'register_number',
            'full_name',
            'department',
            'cgpa',
            'email',
            'phone',
            'placement_status',
            'company_name',
            'package_lpa',
            'offer_date',
            'created_at',
            'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def validate_register_number(self, value):
        val_str = str(value).strip()
        if not re.match(r'^9225\d{8}$', val_str):
            raise serializers.ValidationError(
                "Register number must follow V.S.B. format: 9225 followed by 8 digits (e.g., 922525205101)."
            )
        
        # Check uniqueness during create or update
        instance = getattr(self, 'instance', None)
        qs = StudentPlacement.objects.filter(register_number=val_str)
        if instance:
            qs = qs.exclude(pk=instance.pk)
        if qs.exists():
            raise serializers.ValidationError("A student with this Register Number already exists in the system.")
        return val_str

    def validate_cgpa(self, value):
        if value is None:
            raise serializers.ValidationError("CGPA is mandatory.")
        try:
            val_dec = Decimal(str(value))
        except Exception:
            raise serializers.ValidationError("CGPA must be a valid numeric value.")
        
        if val_dec < Decimal("0.00") or val_dec > Decimal("10.00"):
            raise serializers.ValidationError("CGPA must be between 0.00 and 10.00.")
        return val_dec

    def validate_phone(self, value):
        val_str = str(value).strip()
        if not re.match(r'^[6-9]\d{9}$', val_str):
            raise serializers.ValidationError(
                "Phone number must be a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
            )
        return val_str

    def validate_email(self, value):
        val_str = str(value).strip().lower()
        instance = getattr(self, 'instance', None)
        qs = StudentPlacement.objects.filter(email__iexact=val_str)
        if instance:
            qs = qs.exclude(pk=instance.pk)
        if qs.exists():
            raise serializers.ValidationError("A student with this Email address already exists.")
        return val_str

    def validate(self, data):
        """
        Cross-field validations:
        - If placement_status == "Placed", company_name cannot be empty or "N/A", and package_lpa must be > 0.
        """
        placement_status = data.get('placement_status', getattr(self.instance, 'placement_status', None))
        company_name = data.get('company_name', getattr(self.instance, 'company_name', ''))
        package_lpa = data.get('package_lpa', getattr(self.instance, 'package_lpa', Decimal('0.00')))

        if placement_status == PlacementStatusChoices.PLACED:
            if not company_name or str(company_name).strip().upper() in ('', 'N/A', 'NONE', 'NULL'):
                raise serializers.ValidationError({
                    "company_name": "Company Name is mandatory when Placement Status is 'Placed'."
                })
            try:
                pkg_val = Decimal(str(package_lpa))
                if pkg_val <= Decimal('0.00'):
                    raise serializers.ValidationError({
                        "package_lpa": "Package (LPA) must be strictly greater than 0.00 for placed candidates."
                    })
            except Exception:
                raise serializers.ValidationError({
                    "package_lpa": "Invalid package value provided."
                })
        else:
            # If not placed, if company_name is blank or omitted, default to N/A
            if not company_name:
                data['company_name'] = "N/A"

        return data
