import { useCallback, useEffect, useState } from 'react';
import { departmentApi, employeeApi, getApiErrorMessage } from '../services/api';

// Fallback departments match the development seed data from the backend.
// They keep the form usable if the departments endpoint is temporarily unavailable.
const fallbackDepartments = [
  { id: 1, name: 'Engineering' },
  { id: 2, name: 'Human Resources' },
  { id: 3, name: 'Finance' }
];

// Hook for the employee list page. It owns loading, error, data, and refetch state.
export function useEmployees({ page, limit, search, searchField }) {
  const [employees, setEmployees] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // useCallback keeps a stable function reference until page/limit/search changes.
  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await employeeApi.getEmployees({ page, limit, search, searchField });
      setEmployees(result.data);
      setTotal(result.total);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to load employees.'));
    } finally {
      setLoading(false);
    }
  }, [page, limit, search, searchField]);

  // Refetch whenever the paging or search inputs change.
  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  return {
    employees,
    total,
    loading,
    error,
    refetch: fetchEmployees
  };
}

// Hook for pages that need one employee record by ID.
export function useEmployee(id) {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load the employee and expose errors in a UI-friendly string.
  const fetchEmployee = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setEmployee(await employeeApi.getEmployee(id));
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to load employee details.'));
    } finally {
      setLoading(false);
    }
  }, [id]);

  // Only request details once a valid route ID exists.
  useEffect(() => {
    if (id) fetchEmployee();
  }, [fetchEmployee, id]);

  return { employee, loading, error, refetch: fetchEmployee };
}

// Hook for loading departments into form controls.
export function useDepartments() {
  const [departments, setDepartments] = useState(fallbackDepartments);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDepartments = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setDepartments(await departmentApi.getDepartments());
    } catch (err) {
      setDepartments(fallbackDepartments);
      // Keep the dropdown usable; the API call itself will still fail if the backend is down.
      setError('');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  return { departments, loading, error, refetch: fetchDepartments };
}
