import React from 'react';
import { Plus, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import EmployeeTable from '../components/EmployeeTable.jsx';
import ErrorState from '../components/ErrorState.jsx';
import LoadingState from '../components/LoadingState.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Pagination from '../components/Pagination.jsx';
import { useEmployees } from '../hooks/useEmployees.js';
import { employeeApi, getApiErrorMessage } from '../services/api.js';
import { getEmployeeName } from '../utils/formatters.js';

// Number of rows requested from the backend per page.
const PAGE_SIZE = 10;
const searchOptions = [
  { value: 'name', label: 'Name', placeholder: 'Search employee name...' },
  { value: 'email', label: 'Email', placeholder: 'Search email address...' },
  { value: 'department', label: 'Department', placeholder: 'Search department...' }
];

// Main index page for browsing, searching, paging, and deleting employees.
export default function EmployeeListPage() {
  const [page, setPage] = useState(1);
  // searchInput updates immediately as the user types.
  const [searchInput, setSearchInput] = useState('');
  // search is the debounced value that actually triggers API requests.
  const [search, setSearch] = useState('');
  const [searchField, setSearchField] = useState('name');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const { employees, total, loading, error, refetch } = useEmployees({
    page,
    limit: PAGE_SIZE,
    search,
    searchField
  });
  const activeSearchOption =
    searchOptions.find((option) => option.value === searchField) || searchOptions[0];

  // Debounce search so the API is not called on every single keystroke.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setPage(1);
      setSearch(searchInput.trim());
    }, 350);

    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const handleSearchFieldChange = (event) => {
    setSearchField(event.target.value);
    setPage(1);
  };

  // Delete the selected employee, close the dialog, then refresh the current list.
  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await employeeApi.deleteEmployee(deleteTarget.id || deleteTarget._id);
      toast.success('Employee deleted');
      setDeleteTarget(null);
      await refetch();
    } catch (err) {
      toast.error(getApiErrorMessage(err, 'Unable to delete employee.'));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="page-shell">
      <PageHeader
        title="Employees"
        description="Search, review, and maintain employee records."
        actions={
          <Link to="/employees/new" className="btn-primary">
            <Plus size={18} />
            Add Employee
          </Link>
        }
      />

      <div className="mb-4 flex flex-col gap-3 rounded-md border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full flex-col gap-2 sm:max-w-2xl sm:flex-row">
          <select
            className="input sm:w-40"
            value={searchField}
            onChange={handleSearchFieldChange}
            aria-label="Search field"
          >
            {searchOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              className="input pl-10"
              placeholder={activeSearchOption.placeholder}
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
            />
          </div>
        </div>
        <p className="text-sm font-medium text-slate-500">{total} total employees</p>
      </div>

      {loading && <LoadingState label="Loading employees" />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && (
        <>
          <EmployeeTable employees={employees} onDelete={setDeleteTarget} />
          <Pagination page={page} limit={PAGE_SIZE} total={total} onPageChange={setPage} />
        </>
      )}

      {/* Dialog stays mounted only while an employee is selected for deletion. */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete employee"
        message={`Delete ${getEmployeeName(deleteTarget)}? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
