package com.example.backend.config;

import com.example.backend.model.Employee;
import com.example.backend.repository.EmployeeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    private final EmployeeRepository employeeRepository;

    public DataInitializer(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Kiểm tra xem database đã có dữ liệu chưa, nếu chưa thì thêm dữ liệu mẫu
        if (employeeRepository.count() == 0) {
            Employee emp1 = Employee.builder()
                    .name("Nguyễn Văn A")
                    .email("a.nguyen@codegym.vn")
                    .phone("0912345678")
                    .department("Training")
                    .position("Lead Trainer")
                    .salary(20000000.0)
                    .status("ACTIVE")
                    .build();

            Employee emp2 = Employee.builder()
                    .name("Trần Thị B")
                    .email("b.tran@codegym.vn")
                    .phone("0923456789")
                    .department("HR")
                    .position("HR Specialist")
                    .salary(12000000.0)
                    .status("ACTIVE")
                    .build();

            Employee emp3 = Employee.builder()
                    .name("Lê Văn C")
                    .email("c.le@codegym.vn")
                    .phone("0934567890")
                    .department("IT")
                    .position("System Admin")
                    .salary(18000000.0)
                    .status("ACTIVE")
                    .build();

            Employee emp4 = Employee.builder()
                    .name("Phạm Minh D")
                    .email("d.pham@codegym.vn")
                    .phone("0945678901")
                    .department("Sales")
                    .position("Business Development")
                    .salary(15000000.0)
                    .status("ACTIVE")
                    .build();

            Employee emp5 = Employee.builder()
                    .name("Hoàng Thị E")
                    .email("e.hoang@codegym.vn")
                    .phone("0956789012")
                    .department("Training")
                    .position("Tutor")
                    .salary(10000000.0)
                    .status("ACTIVE")
                    .build();

            employeeRepository.saveAll(Arrays.asList(emp1, emp2, emp3, emp4, emp5));
            System.out.println(">>> Đã khởi tạo thành công 5 nhân viên mẫu của Codegym vào database!");
        }
    }
}
