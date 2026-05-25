import React from 'react';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency, getDepartmentName, getEmployeeName } from '../utils/formatters';

// Employee table for list results. Action handlers are passed in from the page.
export default function EmployeeTable({ employees, onDelete }) {
  // Empty state appears after a successful request that returned no rows.
  if (!employees.length) {
    return (
      <div className="rounded-md border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-base font-semibold text-slate-900">No employees found</p>
        <p className="mt-1 text-sm text-slate-500">Try another search or add a new employee.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Employee
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Role
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Department
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Salary
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {employees.map((employee) => (
              // Support both "id" and Mongo-style "_id" from different backend stacks.
              <tr key={employee.id || employee._id} className="hover:bg-slate-50">
                <td className="whitespace-nowrap px-4 py-4">
                  <div>
                    <Link
                      to={`/employees/${employee.id || employee._id}`}
                      className="font-semibold text-slate-950 hover:text-brand-600"
                    >
                      {getEmployeeName(employee)}
                    </Link>
                    <p className="text-sm text-slate-500">{employee.email || 'No email'}</p>
                  </div>
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">
                  {employee.position || employee.jobTitle || 'Not provided'}
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">
                  {getDepartmentName(employee)}
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-700">
                  {formatCurrency(employee.salary)}
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      to={`/employees/${employee.id || employee._id}`}
                      className="icon-btn"
                      aria-label="View employee"
                      title="View"
                    >
                      <Eye size={17} />
                    </Link>
                    <Link
                      to={`/employees/${employee.id || employee._id}/edit`}
                      className="icon-btn"
                      aria-label="Edit employee"
                      title="Edit"
                    >
                      <Pencil size={17} />
                    </Link>
                    <button
                      type="button"
                      className="icon-btn text-red-600 hover:text-red-700"
                      onClick={() => onDelete(employee)}
                      aria-label="Delete employee"
                      title="Delete"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
