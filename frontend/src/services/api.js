import axios from 'axios';

// Shared Axios client. All frontend API calls go through this configured instance.
const api = axios.create({
  // In development, /api is proxied by Vite to http://localhost:8080/api.
  // Override with VITE_API_BASE_URL if you want to call a backend directly.
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
});

// Convert the backend's standard error shape into a readable message.
export const getApiErrorMessage = (err, fallback = 'Something went wrong.') => {
  const payload = err.response?.data;
  if (!payload) return err.message || fallback;

  if (payload.validationErrors) {
    return Object.values(payload.validationErrors).join(' ');
  }

  return payload.message || payload.error || fallback;
};

// Return field-level validation errors from the backend when present.
export const getApiValidationErrors = (err) => {
  return err.response?.data?.validationErrors || {};
};

// Different backends often shape paginated responses differently.
// This helper converts common response formats into one shape the UI can trust.
const normalizeListResponse = (response) => {
  const payload = response.data;

  // If the backend returns a plain array, treat it as a single-page result.
  if (Array.isArray(payload)) {
    return {
      data: payload,
      total: payload.length,
      page: 1,
      limit: payload.length || 10
    };
  }

  // Support common names from REST APIs, Spring Page responses, and custom payloads.
  return {
    data: payload.data || payload.content || payload.employees || [],
    total: payload.total || payload.totalElements || payload.count || 0,
    page: payload.page || payload.number + 1 || 1,
    limit: payload.limit || payload.size || 10
  };
};

// Convert UI form values into the EmployeeRequest shape documented by Swagger.
const toEmployeeRequest = (employee) => ({
  firstName: employee.firstName,
  lastName: employee.lastName,
  email: employee.email,
  phoneNumber: employee.phoneNumber || employee.phone || '',
  position: employee.position,
  salary: Number(employee.salary),
  departmentId: Number(employee.departmentId),
  hireDate: employee.hireDate,
  status: employee.status
});

// Employee-specific API methods. Components import this object instead of using Axios directly.
export const employeeApi = {
  // Fetch a paginated employee list.
  // Spring-style APIs usually expect zero-based "page" and "size" query params.
  async getEmployees({
    page = 1,
    limit = 10,
    search = '',
    searchField = 'name',
    sort = 'lastName,asc'
  } = {}) {
    const endpoint = search ? '/v1/employees/search' : '/v1/employees';
    const searchParams = search ? { [searchField]: search } : {};
    const response = await api.get(endpoint, {
      params: {
        page: Math.max(0, page - 1),
        size: limit,
        sort,
        ...searchParams
      }
    });
    return normalizeListResponse(response);
  },

  // Fetch one employee by ID for the details/edit pages.
  async getEmployee(id) {
    const response = await api.get(`/v1/employees/${id}`);
    return response.data;
  },

  // Create a new employee record.
  async createEmployee(employee) {
    const response = await api.post('/v1/employees', toEmployeeRequest(employee));
    return response.data;
  },

  // Replace/update an existing employee record.
  async updateEmployee(id, employee) {
    const response = await api.put(`/v1/employees/${id}`, toEmployeeRequest(employee));
    return response.data;
  },

  // Delete an employee record.
  async deleteEmployee(id) {
    const response = await api.delete(`/v1/employees/${id}`);
    return response.data;
  }
};

// Department API methods power the employee form dropdown.
export const departmentApi = {
  async getDepartments() {
    const response = await api.get('/v1/departments');
    return response.data;
  },

  async getDepartment(id) {
    const response = await api.get(`/v1/departments/${id}`);
    return response.data;
  },

  async createDepartment(department) {
    const response = await api.post('/v1/departments', department);
    return response.data;
  },

  async updateDepartment(id, department) {
    const response = await api.put(`/v1/departments/${id}`, department);
    return response.data;
  },

  async deleteDepartment(id) {
    const response = await api.delete(`/v1/departments/${id}`);
    return response.data;
  }
};

export default api;
