package com.sln.sln_chit_management_api.controller;

import com.sln.sln_chit_management_api.entity.Payment;
import com.sln.sln_chit_management_api.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/payments")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    // Create Payment
    @PostMapping
    public Payment savePayment(
            @RequestBody Payment payment) {

        return paymentService.savePayment(payment);
    }

    // Get All Payments
    @GetMapping
    public List<Payment> getAllPayments() {

        return paymentService.getAllPayments();
    }

    // Get Payment By ID
    @GetMapping("/{id}")
    public Payment getPaymentById(
            @PathVariable Long id) {

        return paymentService.getPaymentById(id);
    }

    // Get Payments By Customer
    @GetMapping("/customer/{customerId}")
    public List<Payment> getPaymentsByCustomer(
            @PathVariable Long customerId) {

        return paymentService.getPaymentsByCustomer(customerId);
    }

    // Get Customer Pending Payments
    @GetMapping("/customer/{customerId}/pending")
    public List<Payment> getCustomerPendingPayments(
            @PathVariable Long customerId) {

        return paymentService
                .getCustomerPendingPayments(customerId);
    }

    // Get Pending Payments
    @GetMapping("/pending")
    public List<Payment> getPendingPayments() {

        return paymentService.getPendingPayments();
    }

    // Get Payments By Group
    @GetMapping("/group/{groupId}")
    public List<Payment> getPaymentsByGroup(
            @PathVariable Long groupId) {

        return paymentService.getPaymentsByGroup(groupId);
    }

    // Get Payments By Month
    @GetMapping("/month/{paymentMonth}")
    public List<Payment> getPaymentsByMonth(
            @PathVariable String paymentMonth) {

        return paymentService.getPaymentsByMonth(paymentMonth);
    }
    
    // Update Payment
@PutMapping("/{id}")
public Payment updatePayment(
        @PathVariable Long id,
        @RequestBody Payment payment) {

    return paymentService.updatePayment(
            id,
            payment);
}

    // Delete Payment
    @DeleteMapping("/{id}")
    public String deletePayment(
            @PathVariable Long id) {

        return paymentService.deletePayment(id);
    }
}