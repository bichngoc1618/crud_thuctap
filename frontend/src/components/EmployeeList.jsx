import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  fetchEmployees, 
  deleteEmployee, 
  setSearchTerm, 
  setDepartmentFilter,
  setSelectedEmployee,
  fetchDepartments
} from '../store/employeeSlice';
import { Search, Plus, Eye, Edit2, Trash2, Users, AlertCircle, RefreshCw } from 'lucide-react';

export default function EmployeeList({ onAddClick, onEditClick, onDetailClick }) {
  const dispatch = useDispatch();
  const { list: employees, departments, status, error, searchTerm, departmentFilter } = useSelector(
    (state) => state.employees
  );

  // Tải danh sách phòng ban từ CSDL
  useEffect(() => {
    dispatch(fetchDepartments());
  }, [dispatch]);

  // Gọi API lấy danh sách nhân viên khi search term hoặc bộ lọc phòng ban thay đổi
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      dispatch(fetchEmployees({ search: searchTerm, department: departmentFilter }));
    }, 300); // Debounce 300ms để tránh call API quá nhiều khi đang gõ

    return () => clearTimeout(delayDebounce);
  }, [searchTerm, departmentFilter, dispatch]);

  const handleSearchChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  const handleDepartmentChange = (e) => {
    dispatch(setDepartmentFilter(e.target.value));
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa nhân sự "${name}" ra khỏi hệ thống Codegym?`)) {
      try {
        await dispatch(deleteEmployee(id)).unwrap();
        alert('Xóa nhân viên thành công!');
      } catch (err) {
        alert(err || 'Không thể xóa nhân viên');
      }
    }
  };

  const getInitials = (name) => {
    if (!name) return 'CG';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="glass-card">
      {/* Thanh công cụ Tìm kiếm, Bộ lọc & Nút Thêm */}
      <div className="filter-bar">
        
        <div className="search-input-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Tìm kiếm theo Tên hoặc Email nhân viên..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="form-control"
          />
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', width: 'auto' }}>
          <select
            value={departmentFilter}
            onChange={handleDepartmentChange}
            className="select-control"
          >
            <option value="ALL">Tất cả phòng ban</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.name}>
                Phòng {dept.name}
              </option>
            ))}
          </select>

          <button className="btn btn-primary" onClick={onAddClick}>
            <Plus size={16} />
            Thêm nhân sự mới
          </button>
        </div>

      </div>

      {/* Hiển thị Banner Lỗi nếu có */}
      {error && (
        <div className="alert-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={20} />
            <span>Lỗi: {error}</span>
          </div>
          <button 
            className="btn btn-secondary btn-icon" 
            onClick={() => dispatch(fetchEmployees({ search: searchTerm, department: departmentFilter }))}
            title="Thử lại"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      )}

      {/* Danh sách dữ liệu */}
      {status === 'loading' && employees.length === 0 ? (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Đang tải dữ liệu nhân viên Codegym...</p>
        </div>
      ) : employees.length === 0 ? (
        <div className="empty-state">
          <Users className="empty-icon" />
          <h4 className="empty-title">Không tìm thấy nhân viên nào</h4>
          <p>Thử thay đổi từ khóa tìm kiếm hoặc thêm mới nhân viên vào hệ thống.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Nhân viên</th>
                <th>Phòng ban</th>
                <th>Chức vụ</th>
                <th>Trạng thái</th>
                <th style={{ textAlign: 'center' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <div className="profile-cell">
                      <div className="avatar-placeholder">
                        {getInitials(employee.name)}
                      </div>
                      <div className="profile-info">
                        <span className="profile-name">{employee.name}</span>
                        <span className="profile-email">{employee.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-dept">{employee.department?.name}</span>
                  </td>
                  <td>{employee.position}</td>
                  <td>
                    <span className={`badge ${employee.status === 'ACTIVE' ? 'badge-active' : 'badge-inactive'}`}>
                      {employee.status === 'ACTIVE' ? 'Hoạt động' : 'Tạm nghỉ'}
                    </span>
                  </td>
                  <td>
                    <div className="action-group" style={{ justifyContent: 'center' }}>
                      
                      <button 
                        className="btn btn-secondary btn-icon"
                        onClick={() => onDetailClick(employee)}
                        title="Xem chi tiết hồ sơ"
                      >
                        <Eye size={14} style={{ color: 'var(--primary)' }} />
                      </button>

                      <button 
                        className="btn btn-secondary btn-icon"
                        onClick={() => onEditClick(employee)}
                        title="Chỉnh sửa thông tin"
                      >
                        <Edit2 size={14} style={{ color: 'var(--success)' }} />
                      </button>

                      <button 
                        className="btn btn-secondary btn-icon"
                        onClick={() => handleDelete(employee.id, employee.name)}
                        title="Xóa nhân sự"
                      >
                        <Trash2 size={14} style={{ color: 'var(--danger)' }} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Phần footer tóm tắt số lượng */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
        <span>Tổng số nhân sự: <strong>{employees.length}</strong> thành viên</span>
        {status === 'loading' && <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}><div className="spinner" style={{ width: '1rem', height: '1rem', borderSize: '2px', margin: 0 }}></div> Đang đồng bộ...</span>}
      </div>

    </div>
  );
}
