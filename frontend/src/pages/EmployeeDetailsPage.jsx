import React from 'react';
import { ArrowLeft, Briefcase, CalendarDays, Mail, Pencil, Phone, Trash2 } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate, useParams } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ErrorState from '../components/ErrorState.jsx';
import LoadingState from '../components/LoadingState.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { useEmployee } from '../hooks/useEmployees.js';
import { employeeApi, getApiErrorMessage } from '../services/api.js';
import {
  formatCurrency,
  formatDate,
  formatStatus,
  getDepartmentName,
  getEmployeeName,
  getEmployeePhone
} from '../utils/formatters.js';

// Small display helper for label/value pairs on the details page.
function DetailItem({ label, value }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-medium text-slate-900">{value || 'Not provided'}</p>
    </div>
  );
}

// Read-only employee profile page with edit and delete actions.
export default function EmployeeDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { employee, loading, error, refetch } = useEmployee(id);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Delete the current employee and return to the list after success.
  const handleDelete = async () => {
    setDeleting(true);
    try {
      await employeeApi.deleteEmployee(id);
      toast.success('Employee deleted');
      navigate('/employees');
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Unable to delete employee.'));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        title={employee ? getEmployeeName(employee) : 'Employee Details'}
        description="Profile, employment, and contact information."
        actions={
          <>
            <Link to="/employees" className="btn-secondary">
              <ArrowLeft size={18} />
              Back
            </Link>
            {employee && (
              <>
                <Link to={`/employees/${id}/edit`} className="btn-secondary">
                  <Pencil size={18} />
                  Edit
                </Link>
                <button type="button" className="btn-danger" onClick={() => setConfirmOpen(true)}>
                  <Trash2 size={18} />
                  Delete
                </button>
              </>
            )}
          </>
        }
      />

      {loading && <LoadingState label="Loading employee details" />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && employee && (
        // Main content uses a two-column layout on large screens and stacks on mobile.
        <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
          <section className="rounded-md border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium text-brand-700">
                  {getDepartmentName(employee)}
                </p>
                <h2 className="mt-1 text-3xl font-bold text-slate-950">{getEmployeeName(employee)}</h2>
                <p className="mt-1 text-slate-500">{employee.position || employee.jobTitle || 'Position not set'}</p>
              </div>
              <span className="inline-flex w-fit items-center rounded-md bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
                {formatStatus(employee.status)}
              </span>
            </div>

            <div className="grid gap-5 pt-6 sm:grid-cols-2 lg:grid-cols-3">
              <DetailItem label="Email" value={employee.email} />
              <DetailItem label="Phone" value={getEmployeePhone(employee)} />
              <DetailItem label="Salary" value={formatCurrency(employee.salary)} />
              <DetailItem label="Hire date" value={formatDate(employee.hireDate)} />
              <DetailItem label="Employee ID" value={employee.employeeId || employee.id || employee._id} />
              <DetailItem label="Address" value={employee.address} />
            </div>
          </section>

          <aside className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-base font-semibold text-slate-950">Quick facts</h3>
            <div className="mt-5 space-y-4">
              <div className="flex gap-3">
                <Mail className="mt-0.5 text-slate-400" size={18} />
                <DetailItem label="Email" value={employee.email} />
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 text-slate-400" size={18} />
                <DetailItem label="Phone" value={getEmployeePhone(employee)} />
              </div>
              <div className="flex gap-3">
                <Briefcase className="mt-0.5 text-slate-400" size={18} />
                <DetailItem label="Role" value={employee.position || employee.jobTitle} />
              </div>
              <div className="flex gap-3">
                <CalendarDays className="mt-0.5 text-slate-400" size={18} />
                <DetailItem label="Started" value={formatDate(employee.hireDate)} />
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Confirmation protects against accidental deletes from the details page. */}
      <ConfirmDialog
        open={confirmOpen}
        title="Delete employee"
        message={`Delete ${getEmployeeName(employee)}? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
