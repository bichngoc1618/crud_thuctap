package com.example.backend.service.impl;

import com.example.backend.model.Department;
import com.example.backend.model.Employee;
import com.example.backend.repository.DepartmentRepository;
import com.example.backend.repository.EmployeeRepository;
import com.example.backend.service.EmployeeService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    // Sử dụng Constructor Injection thay vì @Autowired trực tiếp trên thuộc tính (Khuyến nghị của Spring)
    public EmployeeServiceImpl(EmployeeRepository employeeRepository, DepartmentRepository departmentRepository) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    @Override
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    @Override
    public Employee getEmployeeById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy nhân viên với ID: " + id));
    }

    @Override
    public Employee createEmployee(Employee employee) {
        if (employeeRepository.existsByEmailIgnoreCase(employee.getEmail())) {
            throw new RuntimeException("Email '" + employee.getEmail() + "' đã tồn tại trong hệ thống!");
        }
        employee.setDepartment(resolveDepartment(employee.getDepartment()));
        return employeeRepository.save(employee);
    }

    @Override
    public Employee updateEmployee(Long id, Employee employeeDetails) {
        Employee employee = getEmployeeById(id);
        
        if (employeeRepository.existsByEmailIgnoreCaseAndIdNot(employeeDetails.getEmail(), id)) {
            throw new RuntimeException("Email '" + employeeDetails.getEmail() + "' đã được sử dụng bởi nhân viên khác!");
        }

        employee.setName(employeeDetails.getName());
        employee.setEmail(employeeDetails.getEmail());
        employee.setPhone(employeeDetails.getPhone());
        employee.setDepartment(resolveDepartment(employeeDetails.getDepartment()));
        employee.setPosition(employeeDetails.getPosition());
        employee.setSalary(employeeDetails.getSalary());
        employee.setStatus(employeeDetails.getStatus());

        return employeeRepository.save(employee);
    }

    private Department resolveDepartment(Department department) {
        if (department == null) {
            throw new RuntimeException("Vui lòng chọn phòng ban hợp lệ!");
        }
        Department dept = null;
        if (department.getId() != null) {
            dept = departmentRepository.findById(department.getId()).orElse(null);
        }
        if (dept == null && department.getName() != null) {
            dept = departmentRepository.findByNameIgnoreCase(department.getName()).orElse(null);
        }
        if (dept == null) {
            throw new RuntimeException("Phòng ban không tồn tại trong hệ thống!");
        }
        return dept;
    }

    @Override
    public void deleteEmployee(Long id) {
        Employee employee = getEmployeeById(id);
        employeeRepository.delete(employee);
    }

    @Override
    public List<Employee> searchEmployees(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return employeeRepository.findAll();
        }
        return employeeRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(keyword, keyword);
    }

    @Override
    public List<Employee> filterByDepartment(String department) {
        if (department == null || department.trim().isEmpty() || department.equalsIgnoreCase("ALL")) {
            return employeeRepository.findAll();
        }
        return employeeRepository.findByDepartmentNameIgnoreCase(department);
    }
}
