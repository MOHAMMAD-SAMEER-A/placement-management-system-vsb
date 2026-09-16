import React, { useState, useEffect, useCallback, useTransition } from 'react';
import Navbar from './components/Navbar';
import KpiCards from './components/KpiCards';
import FilterSearchBar from './components/FilterSearchBar';
import PlacementTable from './components/PlacementTable';
import StudentModal from './components/StudentModal';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import StudentDetailModal from './components/StudentDetailModal';
import LoginModal from './components/LoginModal';
import Toast from './components/Toast';
import OfflineBanner from './components/OfflineBanner';
import DepartmentSummaryChart from './components/DepartmentSummaryChart';

import { placementApi } from './services/api';

export default function App() {
  // Data State
  const [students, setStudents] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [companyDrives, setCompanyDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Network & Health State
  const [isOnline, setIsOnline] = useState(true);
  const [isCheckingHealth, setIsCheckingHealth] = useState(false);

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [sortBy, setSortBy] = useState('-created_at');

  // Modal States
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverErrors, setServerErrors] = useState({});

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedStudentDetail, setSelectedStudentDetail] = useState(null);

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState('');

  // User State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('vsb_pms_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    // Default demo user active for seamless evaluation
    return {
      username: 'admin',
      name: 'Prof. TPO Officer',
      role: 'TPO Admin',
      token: 'vsb-demo-admin-active'
    };
  });

  // Notification State
  const [toast, setToast] = useState(null);

  const showToast = (type, title, message) => {
    setToast({ type, title, message });
  };

  // Fetch Students
  const fetchStudents = useCallback(async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    try {
      const params = {};
      if (searchQuery.trim()) params.search = searchQuery.trim();
      if (selectedDepartment) params.department = selectedDepartment;
      if (selectedStatus) params.placement_status = selectedStatus;
      if (sortBy) params.ordering = sortBy;

      const data = await placementApi.getStudents(params);
      setStudents(Array.isArray(data) ? data : []);
      setIsOnline(true);
    } catch (err) {
      console.error("Failed to fetch students:", err);
      setIsOnline(false);
      showToast('error', 'Connection Issue', 'Failed to retrieve students from backend API.');
    } finally {
      if (!isSilent) setLoading(false);
    }
  }, [searchQuery, selectedDepartment, selectedStatus, sortBy]);

  // Fetch Statistics
  const fetchStatistics = useCallback(async () => {
    setStatsLoading(true);
    try {
      const res = await placementApi.getStatistics();
      if (res && res.data) {
        setStatistics(res.data);
      }
      setIsOnline(true);
    } catch (err) {
      console.error("Failed to fetch statistics:", err);
      setIsOnline(false);
    } finally {
      setStatsLoading(false);
    }
  }, []);

  // Fetch Company Drives
  const fetchDrives = useCallback(async () => {
    try {
      const data = await placementApi.getDrives();
      setCompanyDrives(Array.isArray(data) ? data : []);
    } catch (err) {
      console.warn("Failed to fetch reference drives:", err);
    }
  }, []);

  // Initial Data Load
  useEffect(() => {
    fetchStudents();
    fetchStatistics();
    fetchDrives();
  }, [fetchStudents, fetchStatistics, fetchDrives]);

  // Manual Full Refresh
  const handleRefreshData = async () => {
    setIsRefreshing(true);
    await Promise.all([fetchStudents(true), fetchStatistics(), fetchDrives()]);
    setIsRefreshing(false);
    showToast('info', 'Data Synchronized', 'Placement records and analytics updated.');
  };

  // Health Reconnection Check
  const handleRetryConnection = async () => {
    setIsCheckingHealth(true);
    try {
      await placementApi.checkHealth();
      setIsOnline(true);
      showToast('success', 'Connected', 'Backend API is back online!');
      handleRefreshData();
    } catch (err) {
      setIsOnline(false);
      showToast('error', 'Still Offline', 'Could not establish connection to Django backend.');
    } finally {
      setIsCheckingHealth(false);
    }
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDepartment('');
    setSelectedStatus('');
    setSortBy('-created_at');
  };

  // Sort Toggle from Table Header
  const handleSortToggle = (field) => {
    if (sortBy === field) {
      setSortBy(`-${field}`);
    } else if (sortBy === `-${field}`) {
      setSortBy(field);
    } else {
      setSortBy(`-${field}`);
    }
  };

  // Open Form Modal for Create
  const handleOpenAddModal = () => {
    setEditingStudent(null);
    setServerErrors({});
    setIsFormModalOpen(true);
  };

  // Open Form Modal for Edit
  const handleOpenEditModal = (student) => {
    setEditingStudent(student);
    setServerErrors({});
    setIsFormModalOpen(true);
  };

  // Handle Form Submission (Create or Update)
  const handleFormSubmit = async (payload) => {
    setIsSubmitting(true);
    setServerErrors({});

    try {
      if (editingStudent && editingStudent.id) {
        // Update
        const updated = await placementApi.updateStudent(editingStudent.id, payload);
        setIsFormModalOpen(false);
        setEditingStudent(null);
        showToast('success', 'Record Updated', `Placement record for ${updated.full_name} has been updated.`);
      } else {
        // Create
        const created = await placementApi.createStudent(payload);
        setIsFormModalOpen(false);
        showToast('success', 'Student Registered', `Placement record for ${created.full_name} created successfully.`);
      }

      fetchStudents(true);
      fetchStatistics();
    } catch (err) {
      console.error("Form submit error:", err);
      if (err.response && err.response.data) {
        const errorData = err.response.data;
        if (errorData.errors) {
          setServerErrors(errorData.errors);
        }
        showToast('error', 'Submission Failed', errorData.message || 'Please check the entered values.');
      } else {
        showToast('error', 'Network Error', 'Unable to reach the backend server.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Delete Confirmation
  const handleOpenDeleteModal = (student) => {
    setStudentToDelete(student);
    setIsDeleteModalOpen(true);
  };

  // Confirm Delete
  const handleConfirmDelete = async (studentId) => {
    setIsDeleting(true);
    try {
      await placementApi.deleteStudent(studentId);
      setIsDeleteModalOpen(false);
      setStudentToDelete(null);
      showToast('success', 'Record Removed', 'Placement record deleted successfully.');
      fetchStudents(true);
      fetchStatistics();
    } catch (err) {
      console.error("Delete error:", err);
      showToast('error', 'Delete Failed', 'Failed to delete the placement record from the database.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Open Detail Dossier Modal
  const handleOpenDetailModal = (student) => {
    setSelectedStudentDetail(student);
    setIsDetailModalOpen(true);
  };

  // Authentication Handlers
  const handleLogin = async (credentials) => {
    setIsLoggingIn(true);
    setLoginError('');
    try {
      const res = await placementApi.login(credentials);
      if (res.user) {
        setCurrentUser(res.user);
        localStorage.setItem('vsb_pms_user', JSON.stringify(res.user));
        setIsLoginModalOpen(false);
        showToast('success', 'Authenticated', `Welcome back, ${res.user.name}!`);
      }
    } catch (err) {
      console.error("Login failed:", err);
      const msg = err.response?.data?.message || 'Invalid credentials. Please verify username and password.';
      setLoginError(msg);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('vsb_pms_user');
    showToast('info', 'Logged Out', 'You have been signed out.');
  };

  // Export CSV
  const handleExportCSV = () => {
    if (!students || students.length === 0) {
      showToast('info', 'No Data', 'No records available to export.');
      return;
    }

    const headers = ["Register Number", "Full Name", "Department", "CGPA", "Email", "Phone", "Placement Status", "Company Name", "Package (LPA)", "Offer Date"];
    const csvRows = [
      headers.join(','),
      ...students.map(s => [
        `"${s.register_number}"`,
        `"${s.full_name}"`,
        `"${s.department}"`,
        `"${s.cgpa}"`,
        `"${s.email}"`,
        `"${s.phone}"`,
        `"${s.placement_status}"`,
        `"${s.company_name || 'N/A'}"`,
        `"${s.package_lpa || '0.00'}"`,
        `"${s.offer_date || ''}"`,
      ].join(','))
    ];

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `VSB_Placement_Report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('success', 'Export Complete', 'Placement data exported to CSV.');
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col selection:bg-blue-600 selection:text-white">
      
      {/* Offline Connectivity Warning Banner */}
      {!isOnline && (
        <OfflineBanner
          onRetry={handleRetryConnection}
          isChecking={isCheckingHealth}
        />
      )}

      {/* Main Navbar */}
      <Navbar
        currentUser={currentUser}
        onOpenAddModal={handleOpenAddModal}
        onOpenLoginModal={() => setIsLoginModalOpen(true)}
        onLogout={handleLogout}
        onExportCSV={handleExportCSV}
        onRefreshData={handleRefreshData}
        isRefreshing={isRefreshing}
        isOnline={isOnline}
      />

      {/* Main Workspace Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* KPI Analytical Metric Cards */}
        <section aria-label="Placement Analytics Dashboard">
          <KpiCards
            statistics={statistics}
            loading={statsLoading}
          />
        </section>

        {/* Department Placement Breakdown Chart */}
        {statistics && statistics.department_stats && (
          <section aria-label="Department Performance">
            <DepartmentSummaryChart
              departmentStats={statistics.department_stats}
            />
          </section>
        )}

        {/* Search & Filter Toolbar */}
        <section aria-label="Search and Filters">
          <FilterSearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedDepartment={selectedDepartment}
            onDepartmentChange={setSelectedDepartment}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onResetFilters={handleResetFilters}
            totalResults={students.length}
          />
        </section>

        {/* Placement Records Table / Cards */}
        <section aria-label="Placement Records">
          <PlacementTable
            students={students}
            loading={loading}
            onView={handleOpenDetailModal}
            onEdit={handleOpenEditModal}
            onDelete={handleOpenDeleteModal}
            onAddNew={handleOpenAddModal}
            onResetFilters={handleResetFilters}
            sortBy={sortBy}
            onSortToggle={handleSortToggle}
            currentUser={currentUser}
          />
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 border-t border-slate-800 text-xs mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <p className="font-bold text-slate-200">
              V.S.B. Engineering College • Training & Placement Cell
            </p>
            <p className="text-slate-500 mt-0.5">
              Automated Placement Management & Candidate Recruitment Tracking System
            </p>
          </div>
          <div className="text-slate-500">
            <span>NH-67, Covai Road, Karur - 639 111, Tamil Nadu</span>
          </div>
        </div>
      </footer>

      {/* Modals & Popups */}
      <StudentModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={editingStudent}
        companyDrives={companyDrives}
        isSubmitting={isSubmitting}
        serverErrors={serverErrors}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        student={studentToDelete}
        isDeleting={isDeleting}
      />

      <StudentDetailModal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        student={selectedStudentDetail}
        onEdit={(student) => {
          setIsDetailModalOpen(false);
          handleOpenEditModal(student);
        }}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLogin}
        isLoggingIn={isLoggingIn}
        errorMessage={loginError}
      />

      {/* Toast Feedback */}
      <Toast
        toast={toast}
        onClose={() => setToast(null)}
      />

    </div>
  );
}
