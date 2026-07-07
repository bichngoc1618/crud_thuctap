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
    List<Employee> findByDepartmentNameIgnoreCase(String departmentName);

    // Kiểm tra trùng lặp Email
    boolean existsByEmailIgnoreCase(String email);

    // Kiểm tra trùng lặp Email ngoại trừ nhân viên hiện tại
    boolean existsByEmailIgnoreCaseAndIdNot(String email, Long id);
}
