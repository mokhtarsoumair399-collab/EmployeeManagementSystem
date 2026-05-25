import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { employeeApi, getApiErrorMessage } from '../services/api.js';

// Page for creating a new employee record.
export default function NewEmployeePage() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  // EmployeeForm validates values first, then this handler sends them to the API.
  const handleSubmit = async (values) => {
    setSaving(true);
    try {
      const created = await employeeApi.createEmployee(values);
      toast.success('Employee created');
      // Prefer navigating to the created record; fall back to the list if no ID is returned.
      navigate(`/employees/${created.id || created._id || ''}`.replace(/\/$/, ''));
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Unable to create employee.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Add Employee"
        description="Create a complete employee profile."
        actions={
          <Link to="/employees" className="btn-secondary">
            <ArrowLeft size={18} />
            Back
          </Link>
        }
      />
      <EmployeeForm submitLabel="Create Employee" loading={saving} onSubmit={handleSubmit} />
    </div>
  );
}
