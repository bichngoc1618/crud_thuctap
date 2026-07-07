package com.example.backend.config;

import com.example.backend.model.Department;
import com.example.backend.model.Employee;
import com.example.backend.repository.DepartmentRepository;
import com.example.backend.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    public DataInitializer(EmployeeRepository employeeRepository, DepartmentRepository departmentRepository) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Khởi tạo phòng ban nếu chưa có
        if (departmentRepository.count() == 0) {
            Department training = Department.builder().name("Training").build();
            Department hr = Department.builder().name("HR").build();
            Department it = Department.builder().name("IT").build();
            Department sales = Department.builder().name("Sales").build();
            Department marketing = Department.builder().name("Marketing").build();
            Department finance = Department.builder().name("Finance").build();

            departmentRepository.saveAll(Arrays.asList(training, hr, it, sales, marketing, finance));
        }

        // Kiểm tra xem database đã có dữ liệu chưa, nếu chưa thì thêm dữ liệu mẫu
        if (employeeRepository.count() == 0) {
            Department training = departmentRepository.findByNameIgnoreCase("Training").orElse(null);
            Department hr = departmentRepository.findByNameIgnoreCase("HR").orElse(null);
            Department it = departmentRepository.findByNameIgnoreCase("IT").orElse(null);
            Department sales = departmentRepository.findByNameIgnoreCase("Sales").orElse(null);

            Employee emp1 = Employee.builder()
                    .name("Nguyễn Văn A")
                    .email("a.nguyen@codegym.vn")
                    .phone("0912345678")
                    .department(training)
                    .position("Lead Trainer")
                    .salary(20000000.0)
                    .status("ACTIVE")
                    .build();

            Employee emp2 = Employee.builder()
                    .name("Trần Thị B")
                    .email("b.tran@codegym.vn")
                    .phone("0923456789")
                    .department(hr)
                    .position("HR Specialist")
                    .salary(12000000.0)
                    .status("ACTIVE")
                    .build();

            Employee emp3 = Employee.builder()
                    .name("Lê Văn C")
                    .email("c.le@codegym.vn")
                    .phone("0934567890")
                    .department(it)
                    .position("System Admin")
                    .salary(18000000.0)
                    .status("ACTIVE")
                    .build();

            Employee emp4 = Employee.builder()
                    .name("Phạm Minh D")
                    .email("d.pham@codegym.vn")
                    .phone("0945678901")
                    .department(sales)
                    .position("Business Development")
                    .salary(15000000.0)
                    .status("ACTIVE")
                    .build();

            Employee emp5 = Employee.builder()
                    .name("Hoàng Thị E")
                    .email("e.hoang@codegym.vn")
                    .phone("0956789012")
                    .department(training)
                    .position("Tutor")
                    .salary(10000000.0)
                    .status("ACTIVE")
                    .build();

            employeeRepository.saveAll(Arrays.asList(emp1, emp2, emp3, emp4, emp5));
        }
    }
}

