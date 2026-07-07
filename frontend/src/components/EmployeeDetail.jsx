import React from 'react';
import { X, Mail, Phone, Briefcase, Shield, Landmark, Award } from 'lucide-react';

export default function EmployeeDetail({ employee, onClose }) {
  if (!employee) return null;

  // Format lương sang định dạng VNĐ
  const formatSalary = (salary) => {
    if (!salary) return 'Chưa cập nhật';
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(salary);
  };

  // Trích ký tự đầu của tên làm Avatar
  const getInitials = (name) => {
    if (!name) return 'CG';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        
        <div className="modal-header">
          <h3 className="modal-title">Thông tin chi tiết nhân viên</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close details">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-grid">
            
            <div className="detail-header-card">
              <div className="detail-avatar">
                {getInitials(employee.name)}
              </div>
              <h2 className="detail-name">{employee.name}</h2>
              <p className="detail-position">{employee.position}</p>
              
              <span className={`badge ${employee.status === 'ACTIVE' ? 'badge-active' : 'badge-inactive'}`}>
                {employee.status === 'ACTIVE' ? 'Đang làm việc' : 'Tạm nghỉ việc'}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              
              <div className="detail-info-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Mail size={16} className="text-secondary" style={{ color: 'var(--primary)' }} />
                  <span className="detail-label">Email liên hệ:</span>
                </div>
                <span className="detail-value">{employee.email}</span>
              </div>

              <div className="detail-info-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={16} style={{ color: 'var(--primary)' }} />
                  <span className="detail-label">Số điện thoại:</span>
                </div>
                <span className="detail-value">{employee.phone || 'Chưa cập nhật'}</span>
              </div>

              <div className="detail-info-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Landmark size={16} style={{ color: 'var(--primary)' }} />
                  <span className="detail-label">Phòng ban:</span>
                </div>
                <span className="badge badge-dept">{employee.department?.name}</span>
              </div>

              <div className="detail-info-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Briefcase size={16} style={{ color: 'var(--primary)' }} />
                  <span className="detail-label">Vị trí công tác:</span>
                </div>
                <span className="detail-value">{employee.position}</span>
              </div>

              <div className="detail-info-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Award size={16} style={{ color: 'var(--primary)' }} />
                  <span className="detail-label">Mức lương cơ bản:</span>
                </div>
                <span className="detail-value" style={{ color: 'var(--success)' }}>
                  {formatSalary(employee.salary)}
                </span>
              </div>

              <div className="detail-info-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Shield size={16} style={{ color: 'var(--primary)' }} />
                  <span className="detail-label">Mã số nhân sự:</span>
                </div>
                <span className="detail-value">CG-EMP-{employee.id.toString().padStart(4, '0')}</span>
              </div>

            </div>

          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-primary" onClick={onClose} style={{ width: '100%' }}>
            Đóng hồ sơ
          </button>
        </div>

      </div>
    </div>
  );
}
