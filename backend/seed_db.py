#!/usr/bin/env python
"""
Automated Database Seeding Script for V.S.B. Engineering College Placement Management System.
Populates standard reference drives, admin user, and the 7 institutional student records.
"""

import os
import sys
from decimal import Decimal
from datetime import date

# Setup Django Environment
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
sys.path.append(BASE_DIR)
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'pms_backend.settings')

import django
django.setup()

from django.contrib.auth.models import User
from placements.models import StudentPlacement, CompanyDrive

def seed_database():
    print("=" * 70)
    print("V.S.B. ENGINEERING COLLEGE - TRAINING & PLACEMENT CELL")
    print("Initiating Automated Database Seeding...")
    print("=" * 70)

    # 1. Create or update Default Admin User
    admin_user, created = User.objects.get_or_create(username='admin')
    admin_user.set_password('vsb@placement2026')
    admin_user.email = 'tpo@vsb.ac.in'
    admin_user.first_name = 'TPO'
    admin_user.last_name = 'Admin'
    admin_user.is_staff = True
    admin_user.is_superuser = True
    admin_user.save()
    print(" [✓] Admin User configured: username='admin' | pass='vsb@placement2026'")

    # 2. Seed Reference Company Drives
    drives_data = [
        {"company_name": "Google Corporation", "industry_sector": "Product / Tech", "eligibility_cgpa": Decimal("7.50")},
        {"company_name": "Amazon", "industry_sector": "Product / E-Commerce", "eligibility_cgpa": Decimal("7.50")},
        {"company_name": "TigerGraph", "industry_sector": "Product / Graph DB", "eligibility_cgpa": Decimal("8.00")},
        {"company_name": "Virtusa", "industry_sector": "IT Consulting", "eligibility_cgpa": Decimal("7.00")},
        {"company_name": "TCS Digital", "industry_sector": "IT Services", "eligibility_cgpa": Decimal("7.00")},
        {"company_name": "Infosys", "industry_sector": "IT Services", "eligibility_cgpa": Decimal("6.50")},
        {"company_name": "Zoho Corporation", "industry_sector": "SaaS / Product", "eligibility_cgpa": Decimal("7.00")},
        {"company_name": "Cognizant", "industry_sector": "IT Services", "eligibility_cgpa": Decimal("6.50")},
    ]

    for d in drives_data:
        drive_obj, _ = CompanyDrive.objects.update_or_create(
            company_name=d["company_name"],
            defaults=d
        )
    print(f" [✓] {len(drives_data)} Company Drive reference profiles seeded.")

    # 3. Seed Mandatory V.S.B. Student Records
    students_data = [
        {
            "register_number": "922525205102",
            "full_name": "Mohammad Sameer A",
            "department": "Information Technology",
            "cgpa": Decimal("7.74"),
            "email": "mohammad.sameer@vsb.ac.in",
            "phone": "9876543210",
            "placement_status": "Placed",
            "company_name": "Google Corporation",
            "package_lpa": Decimal("20.00"),
            "offer_date": date(2026, 8, 15),
        },
        {
            "register_number": "922525205071",
            "full_name": "Karthikeya Manikandan S",
            "department": "Information Technology",
            "cgpa": Decimal("7.80"),
            "email": "karthikeya.m@vsb.ac.in",
            "phone": "9876543211",
            "placement_status": "Placed",
            "company_name": "Amazon",
            "package_lpa": Decimal("16.00"),
            "offer_date": date(2026, 8, 20),
        },
        {
            "register_number": "922525205103",
            "full_name": "Johnjoshwa",
            "department": "Information Technology",
            "cgpa": Decimal("9.80"),
            "email": "johnjoshwa@vsb.ac.in",
            "phone": "9876543212",
            "placement_status": "In Process",
            "company_name": "TCS Digital",
            "package_lpa": Decimal("7.00"),
            "offer_date": date(2026, 9, 1),
        },
        {
            "register_number": "922525205104",
            "full_name": "Muhammad Anshar M",
            "department": "Artificial Intelligence & Data Science",
            "cgpa": Decimal("8.95"),
            "email": "anshar.m@vsb.ac.in",
            "phone": "9876543213",
            "placement_status": "Placed",
            "company_name": "TigerGraph",
            "package_lpa": Decimal("12.50"),
            "offer_date": date(2026, 8, 28),
        },
        {
            "register_number": "922525205105",
            "full_name": "Nandha S",
            "department": "Electronics & Communication Engineering",
            "cgpa": Decimal("8.25"),
            "email": "nandha.s@vsb.ac.in",
            "phone": "9876543214",
            "placement_status": "In Process",
            "company_name": "Infosys",
            "package_lpa": Decimal("6.50"),
            "offer_date": date(2026, 9, 5),
        },
        {
            "register_number": "922525205106",
            "full_name": "Mithilesh K R",
            "department": "Computer Science & Engineering",
            "cgpa": Decimal("8.70"),
            "email": "mithilesh.kr@vsb.ac.in",
            "phone": "9876543215",
            "placement_status": "Placed",
            "company_name": "Virtusa",
            "package_lpa": Decimal("7.50"),
            "offer_date": date(2026, 8, 30),
        },
        {
            "register_number": "922525205107",
            "full_name": "Kishore P",
            "department": "Mechanical Engineering",
            "cgpa": Decimal("7.90"),
            "email": "kishore.p@vsb.ac.in",
            "phone": "9876543216",
            "placement_status": "Unplaced",
            "company_name": "N/A",
            "package_lpa": Decimal("0.00"),
            "offer_date": None,
        }
    ]

    for item in students_data:
        reg_no = item["register_number"]
        student_obj, was_created = StudentPlacement.objects.update_or_create(
            register_number=reg_no,
            defaults=item
        )
        action = "Created" if was_created else "Updated"
        print(f" [{action}] {student_obj.full_name} ({student_obj.register_number}) - {student_obj.department} | Status: {student_obj.placement_status}")

    print("=" * 70)
    print(f" [✓] Total student placement records in database: {StudentPlacement.objects.count()}")
    print("Database seeding completed successfully!")
    print("=" * 70)

if __name__ == '__main__':
    seed_database()
