# V.S.B. Placement Management System (PMS)
### **Training & Placement Cell • Career Guidance and Placement Automation**
**Institution:** V.S.B. Engineering College, Karur, Tamil Nadu

---

## 1. Title and Project Overview

The **V.S.B. Placement Management System (PMS)** is an institutional-grade, full-stack web application developed for the Training & Placement Cell of **V.S.B. Engineering College**. The portal automates the tracking, evaluation, administration, and statistical reporting of campus recruitment drives, student eligibility, and employment offers across all academic engineering disciplines.

The system empowers:
1. **Training & Placement Officer (TPO) / Placement Admin:** Full administrative control (Full CRUD, Drive management, candidate validation, CSV export, analytics monitoring).
2. **Department Placement Coordinator:** Streamlined department-level filtering, tracking of in-process recruitment stages, and candidate verification.

---

## 2. Problem Statement

Campus recruitment in higher education institutions often suffers from fragmented data pipelines, spreadsheet mismanagement, unstandardized eligibility filtering, and delayed metric reporting. Manual validation of student CGPA thresholds, backlogs, contact details, and multiple job offers frequently leads to discrepancies and communication delays between corporate recruiters, departmental coordinators, and the central T&P Cell.

---

## 3. Objectives

- **Centralized Record Management:** Maintain an authoritative relational registry of student placement dossiers.
- **Strict Data Integrity:** Enforce institutional register number constraints (`9225xxxxxxxx`), Indian mobile number validations (`^[6-9]\d{9}$`), CGPA boundaries (0.00 – 10.00), and conditional offer validations.
- **Live Recruitment Analytics:** Deliver instant KPI metrics (Total Placed, Placement %, In-Process candidates, Average & Highest CTC).
- **Responsive UI/UX:** Provide a single-page application (SPA) with real-time search, multi-criteria filtering, toast notifications, offline resiliency, and responsive data presentation.

---

## 4. Technology Stack

| Layer | Technology | Description |
| :--- | :--- | :--- |
| **Frontend UI/UX** | React 18+ / React 19 | Component-driven Single Page Application |
| **Build & Tooling** | Vite 8+ | High-performance frontend bundling |
| **Styling** | Tailwind CSS v4 | Institutional styling with custom color tokens & micro-interactions |
| **Icons** | Lucide React | Modern, lightweight iconography |
| **HTTP Client** | Axios | REST API communication with timeout handling |
| **Backend API** | Python 3.14+ / Django 6+ | Enterprise-ready MVC framework |
| **API Framework** | Django REST Framework (DRF) | Standardized RESTful endpoints and serializers |
| **CORS Middleware** | `django-cors-headers` | Cross-Origin Resource Sharing control |
| **Database** | SQLite (PostgreSQL compatible) | Relational database with automated migrations |
| **Environment** | `python-dotenv` | Strict `.env` configuration management |
| **Testing** | Django Test Runner (`APITestCase`) | Automated unit and integration test suite |

---

## 5. System Architecture

```mermaid
flowchart TD
    subgraph Client ["Client Layer (Browser / SPA)"]
        UI["React 18+ Single Page Application"]
        State["React Hooks State / Cache"]
        Axios["Axios HTTP Service (/api/...)"]
        UI --> State
        State --> Axios
    end

    subgraph Gateway ["Middleware & Security"]
        CORS["django-cors-headers"]
        AuthMid["JWT / Session Authentication"]
        ExceptionHandler["Uniform DRF Exception Handler"]
    end

    subgraph Backend ["Backend Layer (Django + DRF)"]
        Urls["pms_backend.urls / placements.urls"]
        ViewSets["StudentPlacementViewSet / Statistics Action"]
        Serializers["ModelSerializers & Field Validators"]
        ORM["Django ORM Layer"]
    end

    subgraph Storage ["Database Layer"]
        DB[(SQLite / PostgreSQL DB)]
    end

    Axios <-->|JSON REST API| CORS
    CORS --> AuthMid --> ExceptionHandler --> Urls --> ViewSets
    ViewSets <--> Serializers
    ViewSets <--> ORM
    ORM <--> DB
```

---

## 6. Database / ER Diagram

```mermaid
erDiagram
    COMPANY_DRIVE {
        int id PK
        string company_name UK
        string industry_sector
        decimal eligibility_cgpa
        datetime created_at
    }

    STUDENT_PLACEMENT {
        int id PK
        string register_number UK "Format: 9225xxxxxxxx"
        string full_name
        string department "Choices: CSE, IT, AIDS, ECE, MECH, EEE"
        decimal cgpa "0.00 to 10.00"
        string email UK "RFC 5322 Compliant"
        string phone "10-digit Indian Mobile"
        string placement_status "Placed | In Process | Unplaced | Higher Studies"
        string company_name "Mandatory if Placed"
        decimal package_lpa ">= 0.00"
        date offer_date "YYYY-MM-DD (Nullable)"
        datetime created_at
        datetime updated_at
    }

    COMPANY_DRIVE ||--o{ STUDENT_PLACEMENT : "recruits candidates for"
```

---

## 7. UI Layout & Component Hierarchy

```
frontend/src/
├── main.jsx                       # React DOM entry point
├── index.css                      # Tailwind CSS v4 imports & theme tokens
├── App.jsx                        # Master Application Coordinator
├── services/
│   └── api.js                     # Axios client & REST endpoints
└── components/
    ├── Navbar.jsx                 # Institutional Header, PMS Badge, Auth Toggle, Actions
    ├── KpiCards.jsx               # Analytical KPI Summary Cards (5 Metrics)
    ├── DepartmentSummaryChart.jsx # Visual Department Placement Performance Bars
    ├── FilterSearchBar.jsx        # Real-time search, Department/Status/Sort filters
    ├── PlacementTable.jsx         # Desktop Tabular layout + Mobile Responsive Cards + Empty State
    ├── StudentModal.jsx           # Add/Edit Form with client-side regex validations
    ├── DeleteConfirmModal.jsx     # Explicit confirmation modal dialog
    ├── StudentDetailModal.jsx     # Dossier view of student placement profile
    ├── LoginModal.jsx             # TPO Admin / Coordinator demo login
    ├── OfflineBanner.jsx          # Network connectivity alert banner
    └── Toast.jsx                  # Auto-dismissing feedback notifications
```

---

## 8. API Endpoint Documentation Table

| Method | Endpoint | Description | Query Parameters / Body | Expected Status Codes |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/api/students/` | List all student placement records | `?search=`, `?department=`, `?placement_status=`, `?ordering=` | `200 OK` |
| **POST** | `/api/students/` | Create a new student placement record | JSON Body (All validated fields) | `201 Created`, `400 Bad Request` |
| **GET** | `/api/students/<id>/` | Retrieve a single student dossier | Path parameter `id` | `200 OK`, `404 Not Found` |
| **PUT** | `/api/students/<id>/` | Update complete student record | Path parameter `id` + JSON Body | `200 OK`, `400 Bad Request`, `404 Not Found` |
| **PATCH** | `/api/students/<id>/` | Partial update student record | Path parameter `id` + JSON Body | `200 OK`, `400 Bad Request`, `404 Not Found` |
| **DELETE**| `/api/students/<id>/` | Delete student record | Path parameter `id` | `204 No Content`, `404 Not Found` |
| **GET** | `/api/students/statistics/` | Retrieve analytical dashboard KPIs | None | `200 OK` |
| **GET** | `/api/drives/` | List reference company drives | None | `200 OK` |
| **POST** | `/api/auth/login/` | Authenticate TPO Admin / Coordinator | `{"username": "admin", "password": "..."}` | `200 OK`, `400 Bad Request` |
| **GET** | `/api/health/` | System Health & Diagnostic check | None | `200 OK` |

---

## 9. CRUD Implementation Details

1. **Create (`POST /api/students/`):**
   - Validates Register Number format (`9225\d{8}`) and rejects duplicates.
   - Validates Indian 10-digit mobile number starting with 6, 7, 8, or 9.
   - Validates CGPA between 0.00 and 10.00.
   - Enforces that `Placed` candidates have a valid `company_name` and `package_lpa > 0`.
2. **Read (`GET /api/students/` & `GET /api/students/<id>/`):**
   - Implements multi-attribute search across Name, Register Number, Recruiter, Email, and Phone.
   - Supports filtering by Academic Department and Placement Status.
   - Supports ascending and descending ordering by CTC, CGPA, Name, and Date.
3. **Update (`PUT/PATCH /api/students/<id>/`):**
   - Allows modifying candidate placement status (e.g. from *In Process* to *Placed* with offer details).
   - Re-evaluates all cross-field constraints upon submission.
4. **Delete (`DELETE /api/students/<id>/`):**
   - Destructive action protected by an explicit confirmation modal dialog.
   - Immediately purges record and triggers database re-indexing.

---

## 10. Testing Results & Test Case Matrix

Automated testing executed via Django REST Framework `APITestCase` in `backend/tests/test_api.py`:

```
======================================================================
Ran 11 tests in 0.044s
Status: OK (100% Pass Rate)
======================================================================
```

| Test ID | Test Method | Test Objective | Input Condition | Expected Status | Result |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **TC-01** | `test_01_create_student_valid_data` | Validate creation of new placement | Valid VSB student payload | `201 Created` | **PASS** |
| **TC-02** | `test_02_reject_duplicate_register_number` | Prevent duplicate student registration | Existing `922525205071` | `400 Bad Request` | **PASS** |
| **TC-03** | `test_03_reject_invalid_cgpa` | Reject out-of-range CGPA | `cgpa = 11.50` & `cgpa = -1.00` | `400 Bad Request` | **PASS** |
| **TC-04** | `test_04_reject_invalid_phone_number` | Enforce Indian 10-digit phone regex | `phone = 12345678` | `400 Bad Request` | **PASS** |
| **TC-05** | `test_05_conditional_validation_for_placed` | Require company & package for Placed | `status = Placed, pkg = 0.0` | `400 Bad Request` | **PASS** |
| **TC-06** | `test_06_get_single_record` | Retrieve existing student dossier | Valid Primary Key ID | `200 OK` | **PASS** |
| **TC-07** | `test_07_get_nonexistent_record_returns_404` | Handle non-existent student query | ID = 999999 | `404 Not Found` | **PASS** |
| **TC-08** | `test_08_update_student_record` | Update package and company details | Modified payload on existing ID | `200 OK` | **PASS** |
| **TC-09** | `test_09_delete_student_record` | Delete student and verify DB purge | Target ID deletion | `204 No Content` | **PASS** |
| **TC-10** | `test_10_search_and_filter_records` | Query by search term & department | `?search=TigerGraph` | `200 OK` | **PASS** |
| **TC-11** | `test_11_placement_statistics_endpoint` | Verify analytical KPI calculations | `GET /api/students/statistics/` | `200 OK` | **PASS** |

---

## 11. Installation & Execution Steps

### Prerequisites
- Python 3.10+ (Recommended: Python 3.14)
- Node.js 18+ & npm (Recommended: Node 20+)

### Step 1: Clone and Navigate
```bash
cd /Users/mdsameer/Desktop/Placement_Management_System
```

### Step 2: Backend Setup & Execution
```bash
# 1. Activate Python virtual environment
source venv/bin/activate

# 2. Install dependencies (if not already installed)
pip install django djangorestframework django-cors-headers python-dotenv

# 3. Navigate to backend and apply migrations
cd backend
python manage.py makemigrations
python manage.py migrate

# 4. Populate pre-seeded student records
python seed_db.py

# 5. Run automated test suite
python manage.py test

# 6. Start Django backend development server
python manage.py runserver 127.0.0.1:8000
```

### Step 3: Frontend Setup & Execution (In a new terminal window)
```bash
cd frontend

# 1. Install frontend dependencies (if not already installed)
npm install

# 2. Start Vite development server
npm run dev
```

*Open your browser and navigate to:* **`http://localhost:5173`**

### Pre-Configured Credentials
- **TPO Placement Admin:** `admin` / `vsb@placement2026`
- **Department Coordinator:** `coordinator` / `vsb@coord2026`

---

## 12. Render Deployment Guide

This repository is configured for one-click deployment on **Render** using `render.yaml` and `Dockerfile` (serving both the built React SPA and the Django REST API from a single Render Web Service backed by Render PostgreSQL).

### Option A: Deploy via Render Blueprint (Recommended)
1. Push the repository changes (`render.yaml`, `Dockerfile`, `.dockerignore`, `backend/`, `frontend/`) to GitHub.
2. Open the [Render Dashboard](https://dashboard.render.com/) and click **New +** → **Blueprint**.
3. Select the `placement-management-system-vsb` repository and approve the Blueprint.
4. Render will automatically:
   - Provision the PostgreSQL database (`vsb-pms-db`).
   - Build the multi-stage Docker image (`frontend` Vite build + `backend` Django/Gunicorn/WhiteNoise).
   - Run database migrations and automatically seed the initial V.S.B. student records and company drives if the database is empty.
   - Verify service readiness using `/api/health/`.

### Option B: Manual Render Web Service (Docker)
1. In Render Dashboard, click **New +** → **Web Service** and connect the GitHub repository.
2. Select **Docker** as the Runtime (Render automatically detects `./Dockerfile`).
3. Set environment variables:
   - `DEBUG=False`
   - `SECRET_KEY=<random-secret-string>`
   - `ALLOWED_HOSTS=.onrender.com`
   - `DATABASE_URL=<your-render-postgres-internal-url>` (optional; falls back to SQLite if omitted)
4. Set **Health Check Path** to `/api/health/` and deploy.

---

## 13. Challenges and Solutions

| # | Challenge Encountered | Technical Solution Implemented |
| :--- | :--- | :--- |
| **1** | **Strict V.S.B. Register Number Format** | Built custom Django regex validator (`^9225\d{8}$`) and client-side real-time regex feedback to prevent formatting inconsistencies. |
| **2** | **Conditional Field Requirements** | Enforced serializer-level cross-field validation (`validate()`) and client-side reactive rendering to make company name and salary mandatory when status is "Placed". |
| **3** | **Uniform API Error Formats** | Implemented `custom_exception_handler` in DRF returning standard `{ status, message, errors: { ... } }` payloads for seamless client error binding. |
| **4** | **Offline Network Handling** | Created sticky `OfflineBanner` component with heartbeat reconnect polling to gracefully inform users if backend is unreachable. |

---

## 14. Future Enhancements

- **Automated Offer Letter OCR:** Integrate Tesseract/Vision API to parse uploaded offer letters and auto-populate compensation packages.
- **WhatsApp / SMS Drive Alerts:** Direct notification integration to broadcast upcoming campus interview schedules to shortlisted students.
- **Resume Builder & ATS Scoring:** In-portal resume generation adhering to institutional placement templates.
- **Company Portal:** Dedicated corporate recruiter interface to schedule drive rounds and post shortlists directly.

---

## 15. Git Repository & Submission Details

### Recommended Git Commit Sequence
```bash
git init
git add .gitignore
git commit -m "chore: setup .gitignore for python, django, and node vite stack"

git add backend/
git commit -m "feat(backend): implement Django models, serializers, views, seed_db script, and test suite"

git add frontend/
git commit -m "feat(frontend): build React 18+ Tailwind SPA with KPI cards, CRUD modals, and filters"

git add VSB_Placement_Postman_Collection.json README.md
git commit -m "docs: add Postman collection and complete 14-section institutional SOP README"
```

---
**Training & Placement Cell • V.S.B. Engineering College**  
*NH-67, Covai Road, Karur - 639 111, Tamil Nadu, India*
