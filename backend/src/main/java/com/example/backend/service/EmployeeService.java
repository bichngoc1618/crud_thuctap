package com.example.backend.service;

import com.example.backend.model.Employee;

import java.util.List;

public interface EmployeeService {
    List<Employee> getAllEmployees();
    
    Employee getEmployeeById(Long id);
    
    Employee createEmployee(Employee employee);
    
    Employee updateEmployee(Long id, Employee employee);
    
    void deleteEmployee(Long id);
    
    List<Employee> searchEmployees(String keyword);
    
    List<Employee> filterByDepartment(String department);
}
