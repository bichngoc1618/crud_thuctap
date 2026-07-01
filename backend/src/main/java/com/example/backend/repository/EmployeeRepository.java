package com.example.backend.repository;

import com.example.backend.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    
    // Tìm kiếm nhân viên theo tên hoặc email chứa từ khóa (không phân biệt hoa thường)
    List<Employee> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(String name, String email);
    
    // Tìm kiếm nhân viên theo phòng ban
    List<Employee> findByDepartmentIgnoreCase(String department);
}
