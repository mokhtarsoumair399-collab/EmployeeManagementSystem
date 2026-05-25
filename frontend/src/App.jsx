import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout.jsx';
import EmployeeDetailsPage from './pages/EmployeeDetailsPage.jsx';
import EmployeeEditPage from './pages/EmployeeEditPage.jsx';
import EmployeeListPage from './pages/EmployeeListPage.jsx';
import NewEmployeePage from './pages/NewEmployeePage.jsx';

export default function App() {
  return (
    <Routes>
      {/* AppLayout provides the shared sidebar/header around every employee page. */}
      <Route element={<AppLayout />}>
        {/* Redirect the root URL to the main employee list. */}
        <Route index element={<Navigate to="/employees" replace />} />
        <Route path="/employees" element={<EmployeeListPage />} />
        <Route path="/employees/new" element={<NewEmployeePage />} />
        <Route path="/employees/:id" element={<EmployeeDetailsPage />} />
        <Route path="/employees/:id/edit" element={<EmployeeEditPage />} />
      </Route>
    </Routes>
  );
}
