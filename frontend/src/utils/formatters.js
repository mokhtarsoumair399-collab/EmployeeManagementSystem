// Convert API date values into a friendly display format.
export const formatDate = (value) => {
  if (!value) return 'Not provided';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(date);
};

// Display salary values consistently across the table and details page.
export const formatCurrency = (value) => {
  if (value === null || value === undefined || value === '') return 'Not provided';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(Number(value));
};

// Some APIs return "name", others return firstName/lastName. This supports both.
export const getEmployeeName = (employee) => {
  if (!employee) return 'Employee';
  return (
    employee.name ||
    [employee.firstName, employee.lastName].filter(Boolean).join(' ') ||
    'Employee'
  );
};

// The backend may return a department string or a full department object.
export const getDepartmentName = (employee) => {
  if (!employee?.department) return 'Not provided';
  if (typeof employee.department === 'string') return employee.department;
  return employee.department.name || 'Not provided';
};

// Support both "phone" and "phoneNumber" field names.
export const getEmployeePhone = (employee) => {
  return employee?.phone || employee?.phoneNumber || 'Not provided';
};

// Convert API enum-like statuses into friendlier display text.
export const formatStatus = (status) => {
  if (!status) return 'Active';
  return String(status)
    .toLowerCase()
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
};
