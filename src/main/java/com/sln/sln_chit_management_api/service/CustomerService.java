package com.sln.sln_chit_management_api.service;

import com.sln.sln_chit_management_api.entity.Customer;
import com.sln.sln_chit_management_api.repository.AuctionRepository;
import com.sln.sln_chit_management_api.repository.CustomerRepository;
import com.sln.sln_chit_management_api.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private AuctionRepository auctionRepository;

    // Save Customer
    public Customer saveCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    // Get All Customers
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    // Get Customer By ID
    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id).orElse(null);
    }

    // Search By Phone
    public List<Customer> getCustomerByPhone(String phone) {
        return customerRepository.findByPhone(phone);
    }

    // Search By Aadhaar
    public Customer getCustomerByAadhaar(String aadhaar) {
        return customerRepository.findByAadhaar(aadhaar);
    }

    // Search By Name
    public List<Customer> getCustomersByName(String name) {
        return customerRepository
                .findByCustomerNameContainingIgnoreCase(name);
    }

    // Get Customers By Group
    public List<Customer> getCustomersByGroup(Long groupId) {
        return customerRepository.findByChitGroup_Id(groupId);
    }

    // Delete Customer
    @Transactional
    public String deleteCustomer(Long id) {

        try {

            // Delete Auctions linked to customer
            auctionRepository.deleteByWinner_Id(id);

            // Delete Payments linked to customer
            paymentRepository.deleteByCustomer_Id(id);

            // Delete Customer
            customerRepository.deleteById(id);

            return "Customer Deleted Successfully";

        } catch (Exception e) {

            e.printStackTrace();

            return e.getMessage();
        }
    }

    // Update Customer
    public Customer updateCustomer(Long id, Customer customerDetails) {

        Customer customer =
                customerRepository.findById(id).orElse(null);

        if (customer != null) {

            customer.setCustomerName(
                    customerDetails.getCustomerName());

            customer.setPhone(
                    customerDetails.getPhone());

            customer.setEmail(
                    customerDetails.getEmail());

            customer.setAadhaar(
                    customerDetails.getAadhaar());

            customer.setNominee(
                    customerDetails.getNominee());

            customer.setAddress(
                    customerDetails.getAddress());

            customer.setProfilePhoto(
                    customerDetails.getProfilePhoto());

            customer.setChitGroup(
                    customerDetails.getChitGroup());

            return customerRepository.save(customer);
        }

        return null;
    }
}