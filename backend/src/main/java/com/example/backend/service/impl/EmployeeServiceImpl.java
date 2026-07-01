package com.example.backend.service.impl;

import com.example.backend.model.Employee;
import com.example.backend.repository.EmployeeRepository;
import com.example.backend.service.EmployeeService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;

    // Sử dụng Constructor Injection thay vì @Autowired trực tiếp trên thuộc tính (Khuyến nghị của Spring)
    public EmployeeServiceImpl(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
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
        // Kiểm tra trùng lặp email (bổ sung business logic)
        employeeRepository.findAll().stream()
                .filter(e -> e.getEmail().equalsIgnoreCase(employee.getEmail()))
                .findAny()
                .ifPresent(e -> {
                    throw new RuntimeException("Email '" + employee.getEmail() + "' đã tồn tại trong hệ thống!");
                });
        return employeeRepository.save(employee);
    }

    @Override
    public Employee updateEmployee(Long id, Employee employeeDetails) {
        Employee employee = getEmployeeById(id);
        
        // Kiểm tra email trùng với người khác
        employeeRepository.findAll().stream()
                .filter(e -> e.getEmail().equalsIgnoreCase(employeeDetails.getEmail()) && !e.getId().equals(id))
                .findAny()
                .ifPresent(e -> {
                    throw new RuntimeException("Email '" + employeeDetails.getEmail() + "' đã được sử dụng bởi nhân viên khác!");
                });

        employee.setName(employeeDetails.getName());
        employee.setEmail(employeeDetails.getEmail());
        employee.setPhone(employeeDetails.getPhone());
        employee.setDepartment(employeeDetails.getDepartment());
        employee.setPosition(employeeDetails.getPosition());
        employee.setSalary(employeeDetails.getSalary());
        employee.setStatus(employeeDetails.getStatus());

        return employeeRepository.save(employee);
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
        return employeeRepository.findByDepartmentIgnoreCase(department);
    }
}
