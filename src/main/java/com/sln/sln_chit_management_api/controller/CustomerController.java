package com.sln.sln_chit_management_api.controller;

import com.sln.sln_chit_management_api.entity.Customer;
import com.sln.sln_chit_management_api.service.CustomerService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/customers")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    // Create Customer
    @PostMapping
    public Customer saveCustomer(
            @Valid @RequestBody Customer customer) {

        return customerService.saveCustomer(customer);
    }

    // Get All Customers
    @GetMapping
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }

    // Get Customer By ID
    @GetMapping("/{id}")
    public Customer getCustomerById(
            @PathVariable Long id) {

        return customerService.getCustomerById(id);
    }

    // Search By Phone
    @GetMapping("/search/phone/{phone}")
    public List<Customer> getCustomerByPhone(
            @PathVariable String phone) {

        return customerService.getCustomerByPhone(phone);
    }

    // Search By Aadhaar
    @GetMapping("/search/aadhaar/{aadhaar}")
    public Customer getCustomerByAadhaar(
            @PathVariable String aadhaar) {

        return customerService.getCustomerByAadhaar(aadhaar);
    }

    // Search By Name
    @GetMapping("/search/name/{name}")
    public List<Customer> getCustomersByName(
            @PathVariable String name) {

        return customerService.getCustomersByName(name);
    }

    // Get Customers By Group
    @GetMapping("/group/{groupId}")
    public List<Customer> getCustomersByGroup(
            @PathVariable Long groupId) {

        return customerService.getCustomersByGroup(groupId);
    }

    // Update Customer
    @PutMapping("/{id}")
    public Customer updateCustomer(
            @PathVariable Long id,
            @Valid @RequestBody Customer customer) {

        return customerService.updateCustomer(id, customer);
    }

    // Delete Customer
    @DeleteMapping("/{id}")
    public String deleteCustomer(
            @PathVariable Long id) {

        return customerService.deleteCustomer(id);
    }
}