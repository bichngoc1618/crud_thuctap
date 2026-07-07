import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addEmployee, updateEmployee, fetchDepartments } from '../store/employeeSlice';
import { X, Save } from 'lucide-react';

const STATUSES = [
  { value: 'ACTIVE', label: 'Hoạt động' },
  { value: 'INACTIVE', label: 'Tạm nghỉ' }
];

export default function EmployeeForm({ employee, onClose }) {
  const dispatch = useDispatch();
  const { departments } = useSelector((state) => state.employees);
  const isEdit = !!employee;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'Training',
    position: '',
    salary: '',
    status: 'ACTIVE'
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (departments.length === 0) {
      dispatch(fetchDepartments());
    }
  }, [dispatch, departments.length]);

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        email: employee.email || '',
        phone: employee.phone || '',
        department: (employee.department && typeof employee.department === 'object') ? employee.department.name : (employee.department || 'Training'),
        position: employee.position || '',
        salary: employee.salary || '',
        status: employee.status || 'ACTIVE'
      });
    }
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Xóa lỗi khi gõ lại
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Họ và tên không được để trống';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email không được để trống';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Định dạng email không hợp lệ (ví dụ: name@codegym.vn)';
    }

    if (!formData.position.trim()) tempErrors.position = 'Chức vụ không được để trống';

    if (formData.salary && (isNaN(formData.salary) || Number(formData.salary) < 0)) {
      tempErrors.salary = 'Lương phải là số dương hợp lệ';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const dataToSend = {
      ...formData,
      department: { name: formData.department },
      salary: formData.salary ? Number(formData.salary) : 0
    };

    setSubmitError('');

    try {
      let resultAction;
      if (isEdit) {
        resultAction = await dispatch(updateEmployee({ id: employee.id, employeeData: dataToSend })).unwrap();
      } else {
        resultAction = await dispatch(addEmployee(dataToSend)).unwrap();
      }
      onClose(); // Đóng modal khi thành công
    } catch (err) {
      setSubmitError(err || 'Đã xảy ra lỗi trong quá trình gửi dữ liệu.');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        <div className="modal-header">
          <h3 className="modal-title">
            {isEdit ? `Cập nhật thông tin: ${employee.name}` : 'Thêm mới nhân viên Codegym'}
          </h3>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            
            {submitError && (
              <div className="alert-banner" style={{ margin: '0 0 1.25rem 0', padding: '0.75rem 1rem' }}>
                <span>{submitError}</span>
              </div>
            )}

            <div className="form-grid">
              
              <div className="form-group form-full">
                <label className="form-label">Họ và tên *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Nhập đầy đủ họ và tên"
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-group form-full">
                <label className="form-label">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="email.nhanvien@codegym.vn"
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Số điện thoại</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Ví dụ: 0912345678"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phòng ban *</label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="select-control"
                  style={{ width: '100%', minWidth: 'unset' }}
                >
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.name}>{dept.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Chức vụ *</label>
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Ví dụ: Trainer, Developer"
                />
                {errors.position && <span className="error-text">{errors.position}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Lương (VND)</label>
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Ví dụ: 15000000"
                />
                {errors.salary && <span className="error-text">{errors.salary}</span>}
              </div>

              <div className="form-group form-full">
                <label className="form-label">Trạng thái làm việc</label>
                <div style={{ display: 'flex', gap: '1.5rem', marginTop: '0.25rem' }}>
                  {STATUSES.map((status) => (
                    <label key={status.value} style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                      <input
                        type="radio"
                        name="status"
                        value={status.value}
                        checked={formData.status === status.value}
                        onChange={handleChange}
                        style={{ accentColor: 'var(--primary)' }}
                      />
                      {status.label}
                    </label>
                  ))}
                </div>
              </div>

            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Hủy bỏ
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={16} />
              {isEdit ? 'Lưu thay đổi' : 'Thêm mới'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
