import React, { useState } from 'react';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import EmployeeDetail from './components/EmployeeDetail';
import { Users } from 'lucide-react';

export default function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);

  const handleAddClick = () => {
    setEditingEmployee(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  };

  const handleDetailClick = (employee) => {
    setViewingEmployee(employee);
    setIsDetailOpen(true);
  };

  return (
    <div className="app-container">
      {/* Header chính của Dashboard */}
      <header className="app-header">
        <div className="brand-section">
          <div className="brand-logo">CG</div>
          <div className="brand-title">
            <h1>Codegym</h1>
            <p>Hệ thống quản lý thông tin nhân sự nội bộ</p>
          </div>
        </div>
      </header>

      {/* Component danh sách chính */}
      <main>
        <EmployeeList
          onAddClick={handleAddClick}
          onEditClick={handleEditClick}
          onDetailClick={handleDetailClick}
        />
      </main>

      {/* Modal Form: Thêm mới hoặc Cập nhật */}
      {isFormOpen && (
        <EmployeeForm
          employee={editingEmployee}
          onClose={() => {
            setIsFormOpen(false);
            setEditingEmployee(null);
          }}
        />
      )}

      {/* Modal Chi tiết hồ sơ */}
      {isDetailOpen && viewingEmployee && (
        <EmployeeDetail
          employee={viewingEmployee}
          onClose={() => {
            setIsDetailOpen(false);
            setViewingEmployee(null);
          }}
        />
      )}

      {/* Footer bản quyền */}
      <footer style={{ marginTop: '3rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
        <p>&copy; 2026 CodeGym Vietnam. Phát triển phục vụ mục đích nghiên cứu & học tập.</p>
      </footer>
    </div>
  );
}
