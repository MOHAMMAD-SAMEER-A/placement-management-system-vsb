export const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Information Technology',
  'Artificial Intelligence & Data Science',
  'Electronics & Communication Engineering',
  'Mechanical Engineering',
  'Electrical & Electronics Engineering',
];

export const PLACEMENT_STATUSES = [
  'Placed',
  'In Process',
  'Unplaced',
  'Higher Studies',
];

const INITIAL_DRIVES = [
  { id: 1, company_name: 'Amazon', industry_sector: 'Product / E-Commerce', eligibility_cgpa: '7.50', created_at: '2026-08-01T09:00:00Z' },
  { id: 2, company_name: 'Cognizant', industry_sector: 'IT Services', eligibility_cgpa: '6.50', created_at: '2026-08-01T09:00:00Z' },
  { id: 3, company_name: 'Google Corporation', industry_sector: 'Product / Tech', eligibility_cgpa: '7.50', created_at: '2026-08-01T09:00:00Z' },
  { id: 4, company_name: 'Infosys', industry_sector: 'IT Services', eligibility_cgpa: '6.50', created_at: '2026-08-01T09:00:00Z' },
  { id: 5, company_name: 'TCS Digital', industry_sector: 'IT Services', eligibility_cgpa: '7.00', created_at: '2026-08-01T09:00:00Z' },
  { id: 6, company_name: 'TigerGraph', industry_sector: 'Product / Graph DB', eligibility_cgpa: '8.00', created_at: '2026-08-01T09:00:00Z' },
  { id: 7, company_name: 'Virtusa', industry_sector: 'IT Consulting', eligibility_cgpa: '7.00', created_at: '2026-08-01T09:00:00Z' },
  { id: 8, company_name: 'Zoho Corporation', industry_sector: 'SaaS / Product', eligibility_cgpa: '7.00', created_at: '2026-08-01T09:00:00Z' },
];

const INITIAL_STUDENTS = [
  {
    id: 1,
    register_number: '922525205102',
    full_name: 'Mohammad Sameer A',
    department: 'Information Technology',
    cgpa: '7.74',
    email: 'mohammad.sameer@vsb.ac.in',
    phone: '9876543210',
    placement_status: 'Placed',
    company_name: 'Google Corporation',
    package_lpa: '20.00',
    offer_date: '2026-08-15',
    created_at: '2026-08-15T10:00:00.000Z',
    updated_at: '2026-08-15T10:00:00.000Z',
  },
  {
    id: 2,
    register_number: '922525205071',
    full_name: 'Karthikeya Manikandan S',
    department: 'Information Technology',
    cgpa: '7.80',
    email: 'karthikeya.m@vsb.ac.in',
    phone: '9876543211',
    placement_status: 'Placed',
    company_name: 'Amazon',
    package_lpa: '16.00',
    offer_date: '2026-08-20',
    created_at: '2026-08-20T10:00:00.000Z',
    updated_at: '2026-08-20T10:00:00.000Z',
  },
  {
    id: 3,
    register_number: '922525205103',
    full_name: 'Johnjoshwa',
    department: 'Information Technology',
    cgpa: '9.80',
    email: 'johnjoshwa@vsb.ac.in',
    phone: '9876543212',
    placement_status: 'In Process',
    company_name: 'TCS Digital',
    package_lpa: '7.00',
    offer_date: '2026-09-01',
    created_at: '2026-09-01T10:00:00.000Z',
    updated_at: '2026-09-01T10:00:00.000Z',
  },
  {
    id: 4,
    register_number: '922525205104',
    full_name: 'Muhammad Anshar M',
    department: 'Artificial Intelligence & Data Science',
    cgpa: '8.95',
    email: 'anshar.m@vsb.ac.in',
    phone: '9876543213',
    placement_status: 'Placed',
    company_name: 'TigerGraph',
    package_lpa: '12.50',
    offer_date: '2026-08-28',
    created_at: '2026-08-28T10:00:00.000Z',
    updated_at: '2026-08-28T10:00:00.000Z',
  },
  {
    id: 5,
    register_number: '922525205105',
    full_name: 'Nandha S',
    department: 'Electronics & Communication Engineering',
    cgpa: '8.25',
    email: 'nandha.s@vsb.ac.in',
    phone: '9876543214',
    placement_status: 'In Process',
    company_name: 'Infosys',
    package_lpa: '6.50',
    offer_date: '2026-09-05',
    created_at: '2026-09-05T10:00:00.000Z',
    updated_at: '2026-09-05T10:00:00.000Z',
  },
  {
    id: 6,
    register_number: '922525205106',
    full_name: 'Mithilesh K R',
    department: 'Computer Science & Engineering',
    cgpa: '8.70',
    email: 'mithilesh.kr@vsb.ac.in',
    phone: '9876543215',
    placement_status: 'Placed',
    company_name: 'Virtusa',
    package_lpa: '7.50',
    offer_date: '2026-08-30',
    created_at: '2026-08-30T10:00:00.000Z',
    updated_at: '2026-08-30T10:00:00.000Z',
  },
  {
    id: 7,
    register_number: '922525205107',
    full_name: 'Kishore P',
    department: 'Mechanical Engineering',
    cgpa: '7.90',
    email: 'kishore.p@vsb.ac.in',
    phone: '9876543216',
    placement_status: 'Unplaced',
    company_name: 'N/A',
    package_lpa: '0.00',
    offer_date: null,
    created_at: '2026-09-06T10:00:00.000Z',
    updated_at: '2026-09-06T10:00:00.000Z',
  },
];

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

const jsonResponse = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  });

const validationErrorResponse = (errors, message = 'Validation failed. Please check the submitted fields.') =>
  jsonResponse({ status: 'error', message, errors }, 400);

const notFoundResponse = (message = 'No StudentPlacement matches the given query.') =>
  jsonResponse(
    { status: 'error', message, errors: { non_field_errors: [message] } },
    404
  );

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGISTER_REGEX = /^9225\d{8}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const ALLOWED_ORDERINGS = new Set([
  'created_at', '-created_at',
  'full_name', '-full_name',
  'register_number', '-register_number',
  'cgpa', '-cgpa',
  'package_lpa', '-package_lpa',
  'offer_date', '-offer_date',
]);

function validateStudentPayload(payload, existingStudents, existingRecord = null, isPartial = false) {
  const errors = {};
  const merged = isPartial && existingRecord ? { ...existingRecord, ...payload } : { ...payload };

  // register_number
  if (!isPartial || Object.prototype.hasOwnProperty.call(payload, 'register_number')) {
    const reg = String(merged.register_number ?? '').trim();
    if (!reg) {
      errors.register_number = ['This field is required.'];
    } else if (!REGISTER_REGEX.test(reg)) {
      errors.register_number = [
        'Register number must follow V.S.B. format: 9225 followed by 8 digits (e.g., 922525205101).',
      ];
    } else if (
      existingStudents.some(
        (s) => s.register_number === reg && (!existingRecord || s.id !== existingRecord.id)
      )
    ) {
      errors.register_number = ['A student with this Register Number already exists in the system.'];
    }
    merged.register_number = reg;
  }

  // full_name
  if (!isPartial || Object.prototype.hasOwnProperty.call(payload, 'full_name')) {
    const name = String(merged.full_name ?? '').trim();
    if (!name) {
      errors.full_name = ['This field is required.'];
    } else if (name.length > 100) {
      errors.full_name = ['Ensure this field has no more than 100 characters.'];
    }
    merged.full_name = name;
  }

  // department
  if (!isPartial || Object.prototype.hasOwnProperty.call(payload, 'department')) {
    const dept = String(merged.department ?? '').trim();
    if (!dept) {
      errors.department = ['This field is required.'];
    } else if (!DEPARTMENTS.includes(dept)) {
      errors.department = [`"${dept}" is not a valid choice.`];
    }
    merged.department = dept;
  }

  // cgpa
  if (!isPartial || Object.prototype.hasOwnProperty.call(payload, 'cgpa')) {
    if (merged.cgpa === null || merged.cgpa === undefined || String(merged.cgpa).trim() === '') {
      errors.cgpa = ['CGPA is mandatory.'];
    } else {
      const cgpaNum = Number(merged.cgpa);
      if (Number.isNaN(cgpaNum) || !Number.isFinite(cgpaNum)) {
        errors.cgpa = ['CGPA must be a valid numeric value.'];
      } else if (cgpaNum < 0 || cgpaNum > 10) {
        errors.cgpa = ['CGPA must be between 0.00 and 10.00.'];
      } else {
        merged.cgpa = cgpaNum.toFixed(2);
      }
    }
  }

  // email
  if (!isPartial || Object.prototype.hasOwnProperty.call(payload, 'email')) {
    const email = String(merged.email ?? '').trim().toLowerCase();
    if (!email) {
      errors.email = ['This field is required.'];
    } else if (!EMAIL_REGEX.test(email)) {
      errors.email = ['Enter a valid email address.'];
    } else if (
      existingStudents.some(
        (s) => s.email.toLowerCase() === email && (!existingRecord || s.id !== existingRecord.id)
      )
    ) {
      errors.email = ['A student with this Email address already exists.'];
    }
    merged.email = email;
  }

  // phone
  if (!isPartial || Object.prototype.hasOwnProperty.call(payload, 'phone')) {
    const phone = String(merged.phone ?? '').trim();
    if (!phone) {
      errors.phone = ['This field is required.'];
    } else if (!PHONE_REGEX.test(phone)) {
      errors.phone = [
        'Phone number must be a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
      ];
    }
    merged.phone = phone;
  }

  // placement_status
  const placementStatus = String(merged.placement_status || 'Unplaced').trim();
  if (!PLACEMENT_STATUSES.includes(placementStatus)) {
    errors.placement_status = [`"${placementStatus}" is not a valid choice.`];
  }
  merged.placement_status = placementStatus;

  // offer_date
  if (merged.offer_date === '' || merged.offer_date === undefined || merged.offer_date === null) {
    merged.offer_date = null;
  } else {
    const offerDateStr = String(merged.offer_date).trim();
    if (!DATE_REGEX.test(offerDateStr)) {
      errors.offer_date = ['Date has wrong format. Use YYYY-MM-DD.'];
    } else {
      merged.offer_date = offerDateStr;
    }
  }

  // Cross-field conditional validation for Placed status
  const companyRaw = String(merged.company_name ?? '').trim();
  const pkgRaw = merged.package_lpa === undefined || merged.package_lpa === null || merged.package_lpa === ''
    ? '0.00'
    : merged.package_lpa;
  const pkgNum = Number(pkgRaw);

  if (Number.isNaN(pkgNum) || !Number.isFinite(pkgNum) || pkgNum < 0) {
    errors.package_lpa = ['Package LPA must be greater than or equal to 0.00.'];
  } else {
    merged.package_lpa = pkgNum.toFixed(2);
  }

  if (placementStatus === 'Placed') {
    if (!companyRaw || ['N/A', 'NONE', 'NULL'].includes(companyRaw.toUpperCase())) {
      errors.company_name = ["Company Name is mandatory when Placement Status is 'Placed'."];
    } else {
      merged.company_name = companyRaw;
    }

    if (!errors.package_lpa && pkgNum <= 0) {
      errors.package_lpa = ['Package (LPA) must be strictly greater than 0.00 for placed candidates.'];
    }
  } else {
    merged.company_name = companyRaw || 'N/A';
  }

  return { errors, data: merged };
}

function sortStudents(list, orderingParam) {
  const ordering = ALLOWED_ORDERINGS.has(orderingParam) ? orderingParam : '-created_at';
  const desc = ordering.startsWith('-');
  const field = desc ? ordering.slice(1) : ordering;
  const numericFields = new Set(['cgpa', 'package_lpa']);

  return [...list].sort((a, b) => {
    let valA = a[field];
    let valB = b[field];

    if (numericFields.has(field)) {
      valA = Number(valA || 0);
      valB = Number(valB || 0);
    } else {
      valA = valA === null || valA === undefined ? '' : String(valA);
      valB = valB === null || valB === undefined ? '' : String(valB);
    }

    let cmp = 0;
    if (valA < valB) cmp = -1;
    else if (valA > valB) cmp = 1;
    return desc ? -cmp : cmp;
  });
}

function computeStatistics(students) {
  const totalStudents = students.length;
  const placedStudents = students.filter((s) => s.placement_status === 'Placed');
  const totalPlaced = placedStudents.length;
  const inProcessCount = students.filter((s) => s.placement_status === 'In Process').length;
  const unplacedCount = students.filter((s) => s.placement_status === 'Unplaced').length;
  const higherStudiesCount = students.filter((s) => s.placement_status === 'Higher Studies').length;

  const placementPercentage =
    totalStudents > 0 ? Math.round((totalPlaced / totalStudents) * 1000) / 10 : 0.0;

  let avgPackage = 0.0;
  let highestPackage = 0.0;
  if (totalPlaced > 0) {
    const packages = placedStudents.map((s) => Number(s.package_lpa || 0));
    const sum = packages.reduce((acc, n) => acc + n, 0);
    avgPackage = Math.round((sum / totalPlaced) * 100) / 100;
    highestPackage = Math.round(Math.max(...packages) * 100) / 100;
  }

  const departmentStats = DEPARTMENTS.map((dept) => {
    const deptStudents = students.filter((s) => s.department === dept);
    const deptTotal = deptStudents.length;
    const deptPlaced = deptStudents.filter((s) => s.placement_status === 'Placed').length;
    const deptPct = deptTotal > 0 ? Math.round((deptPlaced / deptTotal) * 1000) / 10 : 0.0;
    return {
      department: dept,
      total: deptTotal,
      placed: deptPlaced,
      percentage: deptPct,
    };
  });

  return {
    status: 'success',
    data: {
      total_students: totalStudents,
      total_placed: totalPlaced,
      total_in_process: inProcessCount,
      total_unplaced: unplacedCount,
      total_higher_studies: higherStudiesCount,
      placement_percentage: placementPercentage,
      average_package_lpa: avgPackage,
      highest_package_lpa: highestPackage,
      department_stats: departmentStats,
    },
  };
}

export function createMemoryStore() {
  const data = new Map();
  return {
    async getJSON(key) {
      return data.has(key) ? JSON.parse(data.get(key)) : null;
    },
    async setJSON(key, value) {
      data.set(key, JSON.stringify(value));
    },
  };
}

async function createBlobsStore() {
  const { getStore } = await import('@netlify/blobs');
  const store = getStore({ name: 'vsb-pms-data', consistency: 'strong' });
  return {
    async getJSON(key) {
      return store.get(key, { type: 'json' });
    },
    async setJSON(key, value) {
      await store.setJSON(key, value);
    },
  };
}

async function loadStudentsState(store) {
  let state = await store.getJSON('students');
  if (!state || !Array.isArray(state.items)) {
    state = {
      nextId: INITIAL_STUDENTS.length + 1,
      items: INITIAL_STUDENTS.map((s) => ({ ...s })),
    };
    await store.setJSON('students', state);
  }
  return state;
}

async function loadDrivesState(store) {
  let drives = await store.getJSON('drives');
  if (!Array.isArray(drives)) {
    drives = INITIAL_DRIVES.map((d) => ({ ...d }));
    await store.setJSON('drives', drives);
  }
  return drives;
}

export function createApiHandler(customStore = null) {
  let cachedStore = null;

  const getActiveStore = async () => {
    if (customStore) return customStore;
    if (cachedStore) return cachedStore;
    try {
      cachedStore = await createBlobsStore();
      return cachedStore;
    } catch {
      cachedStore = createMemoryStore();
      return cachedStore;
    }
  };

  return async function apiHandler(req) {
    if (req.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(req.url);
    let route = url.pathname
      .replace(/^\/\.netlify\/functions\/api/, '')
      .replace(/^\/api/, '');
    if (!route.startsWith('/')) route = `/${route}`;
    const normalizedRoute = route.length > 1 ? route.replace(/\/+$/, '') : route;

    // 1. Health Check: GET /api/health/
    if (normalizedRoute === '/health' && req.method === 'GET') {
      return jsonResponse({
        status: 'healthy',
        institution: 'V.S.B. Engineering College',
        service: 'Placement Management System REST API',
        version: '1.0.0',
      });
    }

    // 2. Authentication: POST /api/auth/login/
    if (normalizedRoute === '/auth/login' && req.method === 'POST') {
      let body = {};
      try {
        body = await req.json();
      } catch {
        body = {};
      }
      const username = String(body.username || '').trim();
      const password = String(body.password || '').trim();

      if (
        (username === 'admin' && password === 'vsb@placement2026') ||
        (username === 'coordinator' && password === 'vsb@coord2026')
      ) {
        const role = username === 'admin' ? 'TPO Admin' : 'Department Coordinator';
        return jsonResponse({
          status: 'success',
          message: `Successfully authenticated as ${role}.`,
          user: {
            username,
            name: username === 'admin' ? 'Prof. TPO Officer' : 'Dept Placement Coordinator',
            role,
            token: `vsb-demo-auth-token-${username}-2026`,
          },
        });
      }

      return jsonResponse(
        {
          status: 'error',
          message: 'Invalid username or password. Demo credentials: admin / vsb@placement2026',
          errors: { credentials: ['Invalid username or password.'] },
        },
        400
      );
    }

    const store = await getActiveStore();

    // 3. Company Drives: GET /api/drives/
    if (normalizedRoute === '/drives') {
      const drives = await loadDrivesState(store);
      if (req.method === 'GET') {
        const sorted = [...drives].sort((a, b) => a.company_name.localeCompare(b.company_name));
        return jsonResponse(sorted);
      }
      return jsonResponse({ status: 'error', message: 'Method not allowed.', errors: {} }, 405);
    }

    // 4. Placement Statistics: GET /api/students/statistics/
    if (normalizedRoute === '/students/statistics' && req.method === 'GET') {
      const state = await loadStudentsState(store);
      return jsonResponse(computeStatistics(state.items));
    }

    // 5. Students Collection: GET & POST /api/students/
    if (normalizedRoute === '/students') {
      const state = await loadStudentsState(store);

      if (req.method === 'GET') {
        let results = [...state.items];
        const search = (url.searchParams.get('search') || '').trim().toLowerCase();
        if (search) {
          results = results.filter((s) =>
            [s.full_name, s.register_number, s.company_name, s.email, s.phone]
              .filter(Boolean)
              .some((field) => String(field).toLowerCase().includes(search))
          );
        }

        const department = (url.searchParams.get('department') || '').trim();
        if (department && department.toLowerCase() !== 'all') {
          results = results.filter((s) => s.department.toLowerCase() === department.toLowerCase());
        }

        const placementStatus = (url.searchParams.get('placement_status') || '').trim();
        if (placementStatus && placementStatus.toLowerCase() !== 'all') {
          results = results.filter(
            (s) => s.placement_status.toLowerCase() === placementStatus.toLowerCase()
          );
        }

        const ordering = (url.searchParams.get('ordering') || '-created_at').trim();
        return jsonResponse(sortStudents(results, ordering));
      }

      if (req.method === 'POST') {
        let payload;
        try {
          payload = await req.json();
        } catch {
          return validationErrorResponse({ non_field_errors: ['Invalid JSON request body.'] });
        }

        const { errors, data } = validateStudentPayload(payload, state.items, null, false);
        if (Object.keys(errors).length > 0) {
          return validationErrorResponse(errors);
        }

        const now = new Date().toISOString();
        const created = {
          id: state.nextId,
          register_number: data.register_number,
          full_name: data.full_name,
          department: data.department,
          cgpa: data.cgpa,
          email: data.email,
          phone: data.phone,
          placement_status: data.placement_status,
          company_name: data.company_name,
          package_lpa: data.package_lpa,
          offer_date: data.offer_date,
          created_at: now,
          updated_at: now,
        };

        state.nextId += 1;
        state.items.push(created);
        await store.setJSON('students', state);
        return jsonResponse(created, 201);
      }

      return jsonResponse({ status: 'error', message: 'Method not allowed.', errors: {} }, 405);
    }

    // 6. Single Student Detail: GET, PUT, PATCH, DELETE /api/students/:id/
    const studentDetailMatch = normalizedRoute.match(/^\/students\/(\d+)$/);
    if (studentDetailMatch) {
      const targetId = Number(studentDetailMatch[1]);
      const state = await loadStudentsState(store);
      const index = state.items.findIndex((s) => s.id === targetId);
      if (index === -1) {
        return notFoundResponse();
      }

      const existing = state.items[index];

      if (req.method === 'GET') {
        return jsonResponse(existing);
      }

      if (req.method === 'PUT' || req.method === 'PATCH') {
        let payload;
        try {
          payload = await req.json();
        } catch {
          return validationErrorResponse({ non_field_errors: ['Invalid JSON request body.'] });
        }

        const isPartial = req.method === 'PATCH';
        const { errors, data } = validateStudentPayload(payload, state.items, existing, isPartial);
        if (Object.keys(errors).length > 0) {
          return validationErrorResponse(errors);
        }

        const updated = {
          ...existing,
          register_number: data.register_number,
          full_name: data.full_name,
          department: data.department,
          cgpa: data.cgpa,
          email: data.email,
          phone: data.phone,
          placement_status: data.placement_status,
          company_name: data.company_name,
          package_lpa: data.package_lpa,
          offer_date: data.offer_date,
          updated_at: new Date().toISOString(),
        };

        state.items[index] = updated;
        await store.setJSON('students', state);
        return jsonResponse(updated);
      }

      if (req.method === 'DELETE') {
        state.items.splice(index, 1);
        await store.setJSON('students', state);
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }

      return jsonResponse({ status: 'error', message: 'Method not allowed.', errors: {} }, 405);
    }

    return notFoundResponse('API endpoint not found.');
  };
}

const defaultHandler = createApiHandler();
export default defaultHandler;
