import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm.jsx';
import ErrorState from '../components/ErrorState.jsx';
import LoadingState from '../components/LoadingState.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useEmployee } from '../hooks/useEmployees.js';
import { employeeApi, getApiErrorMessage } from '../services/api.js';
import { getEmployeeName } from '../utils/formatters.js';

// Page for editing an existing employee. The employee ID comes from the URL.
export default function EmployeeEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employee, loading, error, refetch } = useEmployee(id);
  const [saving, setSaving] = useState(false);

  // Save the validated form values and return to the details page.
  const handleSubmit = async (values) => {
    setSaving(true);
    try {
      await employeeApi.updateEmployee(id, values);
      toast.success('Employee updated');
      navigate(`/employees/${id}`);
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Unable to update employee.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        title={employee ? `Edit ${getEmployeeName(employee)}` : 'Edit Employee'}
        description="Update employee profile information."
        actions={
          <Link to={employee ? `/employees/${id}` : '/employees'} className="btn-secondary">
            <ArrowLeft size={18} />
            Back
          </Link>
        }
      />
      {/* Only render the form after the existing employee has loaded. */}
      {loading && <LoadingState label="Loading employee" />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && employee && (
        <EmployeeForm
          initialValues={employee}
          submitLabel="Save Changes"
          loading={saving}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}
