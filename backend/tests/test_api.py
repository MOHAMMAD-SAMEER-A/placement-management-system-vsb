from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework import status
from decimal import Decimal
from datetime import date

from placements.models import StudentPlacement, PlacementStatusChoices, DepartmentChoices

class StudentPlacementAPITests(APITestCase):
    def setUp(self):
        self.valid_student_data = {
            "register_number": "922525205102",
            "full_name": "Mohammad Sameer A",
            "department": "Information Technology",
            "cgpa": "7.74",
            "email": "mohammad.sameer@vsb.ac.in",
            "phone": "9876543210",
            "placement_status": "Placed",
            "company_name": "Google Corporation",
            "package_lpa": "20.00",
            "offer_date": "2026-08-15"
        }
        self.created_student = StudentPlacement.objects.create(
            register_number="922525205071",
            full_name="Karthikeya Manikandan S",
            department="Information Technology",
            cgpa=Decimal("7.80"),
            email="karthikeya.m@vsb.ac.in",
            phone="9876543211",
            placement_status=PlacementStatusChoices.PLACED,
            company_name="Amazon",
            package_lpa=Decimal("16.00"),
            offer_date=date(2026, 8, 20)
        )

    def test_01_create_student_valid_data(self):
        """Test creating a new student placement record with valid payload (201 Created)."""
        url = reverse('student-list')
        response = self.client.post(url, self.valid_student_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['register_number'], self.valid_student_data['register_number'])
        self.assertEqual(response.data['full_name'], self.valid_student_data['full_name'])
        self.assertTrue(StudentPlacement.objects.filter(register_number="922525205102").exists())

    def test_02_reject_duplicate_register_number(self):
        """Test rejecting a payload with an already registered register number (400 Bad Request)."""
        url = reverse('student-list')
        duplicate_data = self.valid_student_data.copy()
        duplicate_data['register_number'] = "922525205071"  # already created in setUp
        duplicate_data['email'] = "unique.email@vsb.ac.in"
        response = self.client.post(url, duplicate_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('register_number', response.data['errors'])

    def test_03_reject_invalid_cgpa(self):
        """Test rejecting invalid CGPA values (< 0.0 or > 10.0) (400 Bad Request)."""
        url = reverse('student-list')
        
        # Test CGPA > 10.0
        invalid_high = self.valid_student_data.copy()
        invalid_high['register_number'] = "922525205999"
        invalid_high['email'] = "high.cgpa@vsb.ac.in"
        invalid_high['cgpa'] = "11.50"
        response_high = self.client.post(url, invalid_high, format='json')
        self.assertEqual(response_high.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('cgpa', response_high.data['errors'])

        # Test negative CGPA
        invalid_neg = self.valid_student_data.copy()
        invalid_neg['register_number'] = "922525205998"
        invalid_neg['email'] = "neg.cgpa@vsb.ac.in"
        invalid_neg['cgpa'] = "-1.00"
        response_neg = self.client.post(url, invalid_neg, format='json')
        self.assertEqual(response_neg.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('cgpa', response_neg.data['errors'])

    def test_04_reject_invalid_phone_number(self):
        """Test rejecting non-Indian or non-10-digit mobile numbers (400 Bad Request)."""
        url = reverse('student-list')
        invalid_phone = self.valid_student_data.copy()
        invalid_phone['register_number'] = "922525205997"
        invalid_phone['email'] = "phone.test@vsb.ac.in"
        invalid_phone['phone'] = "12345678"  # Invalid format
        response = self.client.post(url, invalid_phone, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('phone', response.data['errors'])

    def test_05_conditional_validation_for_placed_status(self):
        """Test that Placed status requires non-empty company_name and package_lpa > 0."""
        url = reverse('student-list')
        invalid_placed = self.valid_student_data.copy()
        invalid_placed['register_number'] = "922525205996"
        invalid_placed['email'] = "placed.check@vsb.ac.in"
        invalid_placed['company_name'] = "N/A"
        invalid_placed['package_lpa'] = "0.00"
        response = self.client.post(url, invalid_placed, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertTrue('company_name' in response.data['errors'] or 'package_lpa' in response.data['errors'])

    def test_06_get_single_record(self):
        """Test retrieving a single student placement record by ID (200 OK)."""
        url = reverse('student-detail', kwargs={'pk': self.created_student.id})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['register_number'], self.created_student.register_number)

    def test_07_get_nonexistent_record_returns_404(self):
        """Test retrieving a nonexistent student ID returns 404 Not Found."""
        url = reverse('student-detail', kwargs={'pk': 999999})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

    def test_08_update_student_record(self):
        """Test updating an existing student placement record (200 OK)."""
        url = reverse('student-detail', kwargs={'pk': self.created_student.id})
        update_payload = {
            "register_number": self.created_student.register_number,
            "full_name": "Karthikeya Manikandan S (Updated)",
            "department": "Information Technology",
            "cgpa": "8.10",
            "email": "karthikeya.m@vsb.ac.in",
            "phone": "9876543211",
            "placement_status": "Placed",
            "company_name": "Amazon AWS",
            "package_lpa": "18.50",
            "offer_date": "2026-08-22"
        }
        response = self.client.put(url, update_payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.created_student.refresh_from_db()
        self.assertEqual(self.created_student.full_name, "Karthikeya Manikandan S (Updated)")
        self.assertEqual(self.created_student.package_lpa, Decimal("18.50"))

    def test_09_delete_student_record(self):
        """Test deleting a student record and verifying deletion in database (204 No Content)."""
        target_id = self.created_student.id
        url = reverse('student-detail', kwargs={'pk': target_id})
        response = self.client.delete(url)
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertFalse(StudentPlacement.objects.filter(id=target_id).exists())

    def test_10_search_and_filter_records(self):
        """Test query filters: search, department, and status."""
        # Create second record
        StudentPlacement.objects.create(
            register_number="922525205104",
            full_name="Muhammad Anshar M",
            department="Artificial Intelligence & Data Science",
            cgpa=Decimal("8.95"),
            email="anshar.m@vsb.ac.in",
            phone="9876543213",
            placement_status=PlacementStatusChoices.PLACED,
            company_name="TigerGraph",
            package_lpa=Decimal("12.50"),
            offer_date=date(2026, 8, 28)
        )
        url = reverse('student-list')
        
        # Search filter
        search_res = self.client.get(url, {'search': 'TigerGraph'})
        self.assertEqual(search_res.status_code, status.HTTP_200_OK)
        self.assertEqual(len(search_res.data), 1)
        self.assertEqual(search_res.data[0]['full_name'], "Muhammad Anshar M")

        # Department filter
        dept_res = self.client.get(url, {'department': 'Information Technology'})
        self.assertEqual(dept_res.status_code, status.HTTP_200_OK)
        self.assertEqual(len(dept_res.data), 1)

    def test_11_placement_statistics_endpoint(self):
        """Test the statistics KPI endpoint calculation."""
        url = reverse('student-statistics')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['status'], 'success')
        data = response.data['data']
        self.assertIn('total_students', data)
        self.assertIn('placement_percentage', data)
        self.assertIn('average_package_lpa', data)
        self.assertIn('highest_package_lpa', data)

    def test_12_health_check_and_spa_root(self):
        """Test the Render health check endpoint and root SPA fallback route."""
        health_res = self.client.get(reverse('health-check'))
        self.assertEqual(health_res.status_code, status.HTTP_200_OK)
        self.assertEqual(health_res.data['status'], 'healthy')

        root_res = self.client.get('/')
        self.assertEqual(root_res.status_code, status.HTTP_200_OK)
