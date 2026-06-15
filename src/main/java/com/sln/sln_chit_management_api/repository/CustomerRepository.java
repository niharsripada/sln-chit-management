package com.sln.sln_chit_management_api.repository;

import com.sln.sln_chit_management_api.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CustomerRepository
        extends JpaRepository<Customer, Long> {

    List<Customer> findByPhone(String phone);

    Customer findByAadhaar(String aadhaar);

    List<Customer> findByCustomerNameContainingIgnoreCase(String customerName);

    List<Customer> findByChitGroup_Id(Long groupId);

}