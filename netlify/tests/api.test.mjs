import test from 'node:test';
import assert from 'node:assert/strict';
import { createApiHandler, createMemoryStore } from '../functions/api.mjs';

function makeRequest(path, { method = 'GET', body = null } = {}) {
  const init = { method, headers: {} };
  if (body !== null) {
    init.headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }
  return new Request(`https://vsb-pms.netlify.app${path}`, init);
}

test('health, drives, auth, statistics, and full student CRUD', async () => {
  const handler = createApiHandler(createMemoryStore());

  // 1. Health check
  const healthRes = await handler(makeRequest('/api/health/'));
  assert.equal(healthRes.status, 200);
  const healthData = await healthRes.json();
  assert.equal(healthData.status, 'healthy');

  // 2. Company drives
  const drivesRes = await handler(makeRequest('/api/drives/'));
  assert.equal(drivesRes.status, 200);
  const drivesData = await drivesRes.json();
  assert.equal(drivesData.length, 8);
  assert.equal(drivesData[0].company_name, 'Amazon');

  // 3. Auth login (valid & invalid)
  const loginOk = await handler(
    makeRequest('/api/auth/login/', {
      method: 'POST',
      body: { username: 'admin', password: 'vsb@placement2026' },
    })
  );
  assert.equal(loginOk.status, 200);
  const loginOkData = await loginOk.json();
  assert.equal(loginOkData.user.role, 'TPO Admin');

  const loginBad = await handler(
    makeRequest('/api/auth/login/', {
      method: 'POST',
      body: { username: 'admin', password: 'wrong' },
    })
  );
  assert.equal(loginBad.status, 400);
  const loginBadData = await loginBad.json();
  assert.ok(loginBadData.errors.credentials);

  // 4. Initial seeded list & statistics
  const listRes = await handler(makeRequest('/api/students/'));
  assert.equal(listRes.status, 200);
  const listData = await listRes.json();
  assert.equal(listData.length, 7);

  const statsRes = await handler(makeRequest('/api/students/statistics/'));
  assert.equal(statsRes.status, 200);
  const statsData = await statsRes.json();
  assert.equal(statsData.status, 'success');
  assert.equal(statsData.data.total_students, 7);
  assert.equal(statsData.data.total_placed, 4);
  assert.equal(statsData.data.highest_package_lpa, 20);

  // 5. Validation failures (duplicate reg no, invalid cgpa, invalid phone, placed missing company/lpa)
  const dupRes = await handler(
    makeRequest('/api/students/', {
      method: 'POST',
      body: {
        register_number: '922525205102',
        full_name: 'Duplicate Student',
        department: 'Information Technology',
        cgpa: '8.00',
        email: 'dup@vsb.ac.in',
        phone: '9876543299',
        placement_status: 'Unplaced',
      },
    })
  );
  assert.equal(dupRes.status, 400);
  assert.ok((await dupRes.json()).errors.register_number);

  const invalidPlacedRes = await handler(
    makeRequest('/api/students/', {
      method: 'POST',
      body: {
        register_number: '922525205991',
        full_name: 'Test Placed',
        department: 'Computer Science & Engineering',
        cgpa: '8.50',
        email: 'placed.invalid@vsb.ac.in',
        phone: '9876543288',
        placement_status: 'Placed',
        company_name: 'N/A',
        package_lpa: '0.00',
      },
    })
  );
  assert.equal(invalidPlacedRes.status, 400);
  assert.ok((await invalidPlacedRes.json()).errors.company_name);

  // 6. Create, search, update, and delete student via /.netlify/functions/api rewrite path
  const createRes = await handler(
    makeRequest('/.netlify/functions/api/students/', {
      method: 'POST',
      body: {
        register_number: '922525205900',
        full_name: 'Arun Kumar V',
        department: 'Computer Science & Engineering',
        cgpa: '8.65',
        email: 'arun.kumar@vsb.ac.in',
        phone: '9876501234',
        placement_status: 'Placed',
        company_name: 'Zoho Corporation',
        package_lpa: '10.00',
        offer_date: '2026-09-10',
      },
    })
  );
  assert.equal(createRes.status, 201);
  const created = await createRes.json();
  assert.equal(created.id, 8);
  assert.equal(created.package_lpa, '10.00');

  const searchRes = await handler(makeRequest('/api/students/?search=Zoho'));
  const searchData = await searchRes.json();
  assert.equal(searchData.length, 1);
  assert.equal(searchData[0].full_name, 'Arun Kumar V');

  const updateRes = await handler(
    makeRequest(`/api/students/${created.id}/`, {
      method: 'PUT',
      body: {
        ...created,
        package_lpa: '12.00',
      },
    })
  );
  assert.equal(updateRes.status, 200);
  assert.equal((await updateRes.json()).package_lpa, '12.00');

  const deleteRes = await handler(
    makeRequest(`/api/students/${created.id}/`, { method: 'DELETE' })
  );
  assert.equal(deleteRes.status, 204);

  const afterDeleteGet = await handler(makeRequest(`/api/students/${created.id}/`));
  assert.equal(afterDeleteGet.status, 404);
});
