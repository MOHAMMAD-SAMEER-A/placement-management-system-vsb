import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  Hash, 
  GraduationCap, 
  Mail, 
  Phone, 
  Building2, 
  DollarSign, 
  Calendar, 
  CheckCircle,
  AlertCircle,
  Loader2,
  Sparkles
} from 'lucide-react';
import { DEPARTMENTS, PLACEMENT_STATUSES } from './FilterSearchBar';

const INITIAL_FORM_STATE = {
  register_number: '',
  full_name: '',
  department: 'Information Technology',
  cgpa: '',
  email: '',
  phone: '',
  placement_status: 'Placed',
  company_name: '',
  package_lpa: '',
  offer_date: '',
};

export default function StudentModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  companyDrives = [],
  isSubmitting,
  serverErrors = {},
}) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [clientErrors, setClientErrors] = useState({});
  const [touched, setTouched] = useState({});

  const isEditMode = Boolean(initialData && initialData.id);

  useEffect(() => {
    if (initialData) {
      setFormData({
        register_number: initialData.register_number || '',
        full_name: initialData.full_name || '',
        department: initialData.department || 'Information Technology',
        cgpa: initialData.cgpa !== undefined ? String(initialData.cgpa) : '',
        email: initialData.email || '',
        phone: initialData.phone || '',
        placement_status: initialData.placement_status || 'Placed',
        company_name: initialData.company_name === 'N/A' ? '' : (initialData.company_name || ''),
        package_lpa: initialData.package_lpa !== undefined ? String(initialData.package_lpa) : '',
        offer_date: initialData.offer_date || '',
      });
    } else {
      setFormData(INITIAL_FORM_STATE);
    }
    setClientErrors({});
    setTouched({});
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const validateField = (name, value, currentForm = formData) => {
    let error = '';

    switch (name) {
      case 'register_number':
        if (!value) {
          error = 'Register Number is mandatory.';
        } else if (!/^9225\d{8}$/.test(value.trim())) {
          error = 'Must follow V.S.B. format: 9225 followed by 8 digits (e.g., 922525205101).';
        }
        break;

      case 'full_name':
        if (!value.trim()) {
          error = 'Student Full Name is mandatory.';
        } else if (value.trim().length > 100) {
          error = 'Name cannot exceed 100 characters.';
        }
        break;

      case 'cgpa':
        if (value === '' || value === null) {
          error = 'CGPA is mandatory.';
        } else {
          const num = parseFloat(value);
          if (isNaN(num)) {
            error = 'CGPA must be a valid number.';
          } else if (num < 0 || num > 10) {
            error = 'CGPA must be between 0.00 and 10.00.';
          }
        }
        break;

      case 'email':
        if (!value.trim()) {
          error = 'Email is mandatory.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          error = 'Please enter a valid RFC-compliant email address.';
        }
        break;

      case 'phone':
        if (!value.trim()) {
          error = 'Phone number is mandatory.';
        } else if (!/^[6-9]\d{9}$/.test(value.trim())) {
          error = 'Must be a 10-digit Indian mobile number starting with 6, 7, 8, or 9.';
        }
        break;

      case 'company_name':
        if (currentForm.placement_status === 'Placed') {
          if (!value || !value.trim() || value.trim().toUpperCase() === 'N/A') {
            error = 'Company Name is mandatory when status is Placed.';
          }
        }
        break;

      case 'package_lpa':
        if (currentForm.placement_status === 'Placed') {
          const pkg = parseFloat(value);
          if (isNaN(pkg) || pkg <= 0) {
            error = 'Package (LPA) must be greater than 0.00 for placed students.';
          }
        }
        break;

      default:
        break;
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };

    // When status changes to non-placed, adjust company and package defaults
    if (name === 'placement_status' && value !== 'Placed') {
      updatedForm.company_name = '';
      updatedForm.package_lpa = '0.00';
    }

    setFormData(updatedForm);

    if (touched[name]) {
      const error = validateField(name, value, updatedForm);
      setClientErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setClientErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSelectDrive = (companyName) => {
    setFormData((prev) => ({ ...prev, company_name: companyName }));
    if (touched.company_name) {
      setClientErrors((prev) => ({ ...prev, company_name: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    // Validate all fields
    const errors = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key], formData);
      if (err) errors[key] = err;
    });

    setClientErrors(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    // Prepare payload
    const payload = {
      register_number: formData.register_number.trim(),
      full_name: formData.full_name.trim(),
      department: formData.department,
      cgpa: parseFloat(formData.cgpa).toFixed(2),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      placement_status: formData.placement_status,
      company_name: formData.placement_status === 'Placed' ? formData.company_name.trim() : (formData.company_name.trim() || 'N/A'),
      package_lpa: formData.placement_status === 'Placed' ? parseFloat(formData.package_lpa).toFixed(2) : '0.00',
      offer_date: formData.offer_date ? formData.offer_date : null,
    };

    onSubmit(payload);
  };

  const getError = (fieldName) => {
    return clientErrors[fieldName] || (serverErrors[fieldName] ? serverErrors[fieldName][0] : null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="bg-slate-900 px-6 py-4 flex items-center justify-between text-white border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-blue-600/30 border border-blue-500/40 text-blue-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold">
                {isEditMode ? 'Update Placement Record' : 'Register New Placement'}
              </h2>
              <p className="text-xs text-slate-400">
                V.S.B. Engineering College • Training & Placement Cell
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          {/* Non-field Server Errors Alert */}
          {serverErrors.non_field_errors && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{serverErrors.non_field_errors.join(', ')}</span>
            </div>
          )}

          {/* Row 1: Register Number & Full Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Register Number <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  name="register_number"
                  value={formData.register_number}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="e.g. 922525205101"
                  className={`w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 transition ${
                    getError('register_number') 
                      ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500 bg-rose-50/20' 
                      : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-600'
                  }`}
                />
              </div>
              {getError('register_number') && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{getError('register_number')}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Student Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="e.g. Mohammad Sameer A"
                  className={`w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 transition ${
                    getError('full_name') 
                      ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500 bg-rose-50/20' 
                      : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-600'
                  }`}
                />
              </div>
              {getError('full_name') && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{getError('full_name')}</p>
              )}
            </div>
          </div>

          {/* Row 2: Department & CGPA */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Department <span className="text-rose-500">*</span>
              </label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                CGPA (0.00 - 10.00) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="e.g. 8.75"
                className={`w-full px-3 py-2 text-sm bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 transition ${
                  getError('cgpa') 
                    ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500 bg-rose-50/20' 
                    : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-600'
                }`}
              />
              {getError('cgpa') && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{getError('cgpa')}</p>
              )}
            </div>
          </div>

          {/* Row 3: Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="e.g. student@vsb.ac.in"
                  className={`w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 transition ${
                    getError('email') 
                      ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500 bg-rose-50/20' 
                      : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-600'
                  }`}
                />
              </div>
              {getError('email') && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{getError('email')}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Phone Number (10 Digits) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="tel"
                  maxLength={10}
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="e.g. 9876543210"
                  className={`w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border rounded-lg focus:outline-none focus:ring-2 transition ${
                    getError('phone') 
                      ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500 bg-rose-50/20' 
                      : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-600'
                  }`}
                />
              </div>
              {getError('phone') && (
                <p className="mt-1 text-[11px] text-rose-600 font-medium">{getError('phone')}</p>
              )}
            </div>
          </div>

          {/* Row 4: Placement Status */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Placement Status <span className="text-rose-500">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PLACEMENT_STATUSES.map((status) => {
                const isSelected = formData.placement_status === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => handleChange({ target: { name: 'placement_status', value: status } })}
                    className={`py-2 px-3 rounded-lg text-xs font-bold border text-center transition ${
                      isSelected
                        ? status === 'Placed'
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : status === 'In Process'
                          ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                          : status === 'Higher Studies'
                          ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                          : 'bg-rose-600 text-white border-rose-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conditional Fields for Placed / In-Process Students */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-blue-600" />
                Drive & Offer Information
              </span>
              {formData.placement_status === 'Placed' && (
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  Mandatory for Placed
                </span>
              )}
            </div>

            {/* Quick-pick drive suggestions */}
            {companyDrives && companyDrives.length > 0 && (
              <div className="space-y-1">
                <span className="text-[11px] text-slate-500 font-medium">Quick Select Company Drive:</span>
                <div className="flex flex-wrap gap-1.5">
                  {companyDrives.slice(0, 6).map((drive) => (
                    <button
                      key={drive.id || drive.company_name}
                      type="button"
                      onClick={() => handleSelectDrive(drive.company_name)}
                      className="text-[11px] px-2 py-0.5 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 rounded border border-slate-200 transition"
                    >
                      + {drive.company_name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Company Name {formData.placement_status === 'Placed' && <span className="text-rose-500">*</span>}
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    name="company_name"
                    value={formData.company_name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder={formData.placement_status === 'Placed' ? 'e.g. Google Corporation' : 'N/A'}
                    className={`w-full pl-9 pr-3 py-2 text-sm bg-white border rounded-lg focus:outline-none focus:ring-2 transition ${
                      getError('company_name') 
                        ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500 bg-rose-50/20' 
                        : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-600'
                    }`}
                  />
                </div>
                {getError('company_name') && (
                  <p className="mt-1 text-[11px] text-rose-600 font-medium">{getError('company_name')}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Package (LPA) {formData.placement_status === 'Placed' && <span className="text-rose-500">*</span>}
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    name="package_lpa"
                    value={formData.package_lpa}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g. 12.50"
                    className={`w-full pl-9 pr-3 py-2 text-sm bg-white border rounded-lg focus:outline-none focus:ring-2 transition ${
                      getError('package_lpa') 
                        ? 'border-rose-300 focus:ring-rose-500/20 focus:border-rose-500 bg-rose-50/20' 
                        : 'border-slate-200 focus:ring-blue-500/20 focus:border-blue-600'
                    }`}
                  />
                </div>
                {getError('package_lpa') && (
                  <p className="mt-1 text-[11px] text-rose-600 font-medium">{getError('package_lpa')}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                Offer / Drive Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="date"
                  name="offer_date"
                  value={formData.offer_date}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
                />
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 rounded-lg border border-slate-300 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg shadow-md transition"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Record...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span>{isEditMode ? 'Update Placement' : 'Save Placement'}</span>
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
