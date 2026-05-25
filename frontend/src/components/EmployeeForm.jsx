import React from 'react';
import { Save } from 'lucide-react';
import { useState } from 'react';
import { useDepartments } from '../hooks/useEmployees.js';

// Default form model used for both creating and editing employees.
const emptyEmployee = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  departmentId: '',
  position: '',
  salary: '',
  hireDate: '',
  status: 'ACTIVE',
  address: ''
};

// Lightweight email check for client-side validation before sending to the API.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^$|^[+]?[0-9 .()-]{7,30}$/;

// Merge API data into the form model and convert date values for <input type="date">.
function toFormValues(employee) {
  return {
    ...emptyEmployee,
    ...employee,
    phone: employee?.phone || employee?.phoneNumber || '',
    departmentId:
      employee?.departmentId ||
      (typeof employee?.department === 'object' ? employee.department.id || '' : ''),
    status: employee?.status || emptyEmployee.status,
    hireDate: employee?.hireDate ? String(employee.hireDate).slice(0, 10) : ''
  };
}

// Reusable employee form. The parent page decides whether submit means create or update.
export default function EmployeeForm({ initialValues, submitLabel, loading, onSubmit }) {
  const [values, setValues] = useState(() => toFormValues(initialValues));
  const [errors, setErrors] = useState({});
  const { departments, loading: departmentsLoading, error: departmentsError } = useDepartments();

  // Update one field at a time and clear that field's validation message.
  const setField = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  // Validate required fields and simple data rules before calling the API.
  const validate = () => {
    const nextErrors = {};

    if (!values.firstName.trim()) nextErrors.firstName = 'First name is required.';
    if (values.firstName.length > 80) nextErrors.firstName = 'First name must be 80 characters or fewer.';
    if (!values.lastName.trim()) nextErrors.lastName = 'Last name is required.';
    if (values.lastName.length > 80) nextErrors.lastName = 'Last name must be 80 characters or fewer.';
    if (!values.email.trim()) nextErrors.email = 'Email is required.';
    if (values.email && !emailPattern.test(values.email)) nextErrors.email = 'Enter a valid email.';
    if (values.email.length > 160) nextErrors.email = 'Email must be 160 characters or fewer.';
    if (values.phone && !phonePattern.test(values.phone)) nextErrors.phone = 'Enter a valid phone number.';
    if (!values.departmentId) nextErrors.departmentId = 'Department is required.';
    if (!values.position.trim()) nextErrors.position = 'Position is required.';
    if (values.position.length > 120) nextErrors.position = 'Position must be 120 characters or fewer.';
    if (!values.salary) nextErrors.salary = 'Salary is required.';
    if (values.salary && Number(values.salary) <= 0) nextErrors.salary = 'Salary must be greater than zero.';
    if (!values.hireDate) nextErrors.hireDate = 'Hire date is required.';
    if (values.hireDate && new Date(values.hireDate) > new Date()) {
      nextErrors.hireDate = 'Hire date cannot be in the future.';
    }
    if (!['ACTIVE', 'INACTIVE'].includes(values.status)) nextErrors.status = 'Select a valid status.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // Prevent browser reload, validate, then pass clean values to the parent page.
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    // Convert salary from an input string into a number or null for the backend.
    onSubmit({
      ...values,
      salary: values.salary === '' ? null : Number(values.salary)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
      {/* Responsive two-column layout: single column on mobile, two columns on tablets/desktops. */}
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="firstName">
            First name
          </label>
          <input
            id="firstName"
            className="input mt-1"
            value={values.firstName}
            onChange={(event) => setField('firstName', event.target.value)}
            disabled={loading}
          />
          {errors.firstName && <p className="field-error">{errors.firstName}</p>}
        </div>

        <div>
          <label className="label" htmlFor="lastName">
            Last name
          </label>
          <input
            id="lastName"
            className="input mt-1"
            value={values.lastName}
            onChange={(event) => setField('lastName', event.target.value)}
            disabled={loading}
          />
          {errors.lastName && <p className="field-error">{errors.lastName}</p>}
        </div>

        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="input mt-1"
            value={values.email}
            onChange={(event) => setField('email', event.target.value)}
            disabled={loading}
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </div>

        <div>
          <label className="label" htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            className="input mt-1"
            value={values.phone}
            onChange={(event) => setField('phone', event.target.value)}
            disabled={loading}
          />
          {errors.phone && <p className="field-error">{errors.phone}</p>}
        </div>

        <div>
          <label className="label" htmlFor="department">
            Department
          </label>
          <select
            id="department"
            className="input mt-1"
            value={values.departmentId}
            onChange={(event) => setField('departmentId', event.target.value)}
            disabled={loading || departmentsLoading}
          >
            <option value="">{departmentsLoading ? 'Loading departments...' : 'Select department'}</option>
            {departments.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
          {errors.departmentId && <p className="field-error">{errors.departmentId}</p>}
          {departmentsError && <p className="field-error">{departmentsError}</p>}
        </div>

        <div>
          <label className="label" htmlFor="position">
            Position
          </label>
          <input
            id="position"
            className="input mt-1"
            value={values.position}
            onChange={(event) => setField('position', event.target.value)}
            disabled={loading}
          />
          {errors.position && <p className="field-error">{errors.position}</p>}
        </div>

        <div>
          <label className="label" htmlFor="salary">
            Salary
          </label>
          <input
            id="salary"
            type="number"
            min="1"
            className="input mt-1"
            value={values.salary ?? ''}
            onChange={(event) => setField('salary', event.target.value)}
            disabled={loading}
          />
          {errors.salary && <p className="field-error">{errors.salary}</p>}
        </div>

        <div>
          <label className="label" htmlFor="hireDate">
            Hire date
          </label>
          <input
            id="hireDate"
            type="date"
            className="input mt-1"
            value={values.hireDate}
            onChange={(event) => setField('hireDate', event.target.value)}
            disabled={loading}
          />
          {errors.hireDate && <p className="field-error">{errors.hireDate}</p>}
        </div>

        <div>
          <label className="label" htmlFor="status">
            Status
          </label>
          <select
            id="status"
            className="input mt-1"
            value={values.status}
            onChange={(event) => setField('status', event.target.value)}
            disabled={loading}
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>
          {errors.status && <p className="field-error">{errors.status}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="label" htmlFor="address">
            Address
          </label>
          <textarea
            id="address"
            rows="3"
            className="input mt-1 resize-y"
            value={values.address}
            onChange={(event) => setField('address', event.target.value)}
            disabled={loading}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button type="submit" className="btn-primary" disabled={loading}>
          <Save size={18} />
          {loading ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
