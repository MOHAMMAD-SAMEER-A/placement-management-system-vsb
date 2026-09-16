from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator, RegexValidator
from decimal import Decimal

class DepartmentChoices(models.TextChoices):
    CSE = "Computer Science & Engineering", "Computer Science & Engineering"
    IT = "Information Technology", "Information Technology"
    AIDS = "Artificial Intelligence & Data Science", "Artificial Intelligence & Data Science"
    ECE = "Electronics & Communication Engineering", "Electronics & Communication Engineering"
    MECH = "Mechanical Engineering", "Mechanical Engineering"
    EEE = "Electrical & Electronics Engineering", "Electrical & Electronics Engineering"


class PlacementStatusChoices(models.TextChoices):
    PLACED = "Placed", "Placed"
    IN_PROCESS = "In Process", "In Process"
    UNPLACED = "Unplaced", "Unplaced"
    HIGHER_STUDIES = "Higher Studies", "Higher Studies"


class CompanyDrive(models.Model):
    """
    Reference entity for campus placement drives and company criteria.
    """
    company_name = models.CharField(max_length=150, unique=True)
    industry_sector = models.CharField(max_length=100, default="IT")
    eligibility_cgpa = models.DecimalField(
        max_digits=4,
        decimal_places=2,
        default=Decimal("6.00"),
        validators=[MinValueValidator(Decimal("0.00")), MaxValueValidator(Decimal("10.00"))]
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.company_name} ({self.industry_sector})"


class StudentPlacement(models.Model):
    """
    Primary Entity: Student Placement Record at V.S.B. Engineering College.
    """
    register_number = models.CharField(
        max_length=20,
        unique=True,
        validators=[
            RegexValidator(
                regex=r'^9225\d{8}$',
                message="Register Number must follow V.S.B. format: 9225 followed by 8 digits (e.g., 922525205101)."
            )
        ],
        help_text="Format: 9225xxxxxxxx"
    )
    full_name = models.CharField(max_length=100)
    department = models.CharField(
        max_length=100,
        choices=DepartmentChoices.choices
    )
    cgpa = models.DecimalField(
        max_digits=4,
        decimal_places=2,
        validators=[
            MinValueValidator(Decimal("0.00"), message="CGPA cannot be negative."),
            MaxValueValidator(Decimal("10.00"), message="CGPA cannot exceed 10.00.")
        ]
    )
    email = models.EmailField(
        unique=True,
        help_text="Institutional or personal email address"
    )
    phone = models.CharField(
        max_length=15,
        validators=[
            RegexValidator(
                regex=r'^[6-9]\d{9}$',
                message="Phone must be a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9."
            )
        ]
    )
    placement_status = models.CharField(
        max_length=50,
        choices=PlacementStatusChoices.choices,
        default=PlacementStatusChoices.UNPLACED
    )
    company_name = models.CharField(
        max_length=150,
        default="N/A",
        blank=True
    )
    package_lpa = models.DecimalField(
        max_digits=5,
        decimal_places=2,
        default=Decimal("0.00"),
        validators=[MinValueValidator(Decimal("0.00"), message="Package LPA must be greater than or equal to 0.00.")]
    )
    offer_date = models.DateField(
        null=True,
        blank=True,
        help_text="Date of placement offer (YYYY-MM-DD)"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Student Placement"
        verbose_name_plural = "Student Placements"

    def __str__(self):
        return f"{self.full_name} ({self.register_number}) - {self.placement_status}"
