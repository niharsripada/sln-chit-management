package com.sln.sln_chit_management_api.service;

import com.sln.sln_chit_management_api.entity.Payment;
import com.sln.sln_chit_management_api.exception.ResourceNotFoundException;
import com.sln.sln_chit_management_api.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    // Save Payment
    public Payment savePayment(Payment payment) {
        return paymentRepository.save(payment);
    }

    // Get All Payments
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    // Get Payment By ID
    public Payment getPaymentById(Long id) {

        return paymentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Payment not found with ID : " + id));
    }

    // Get Payments By Customer
    public List<Payment> getPaymentsByCustomer(
            Long customerId) {

        return paymentRepository.findByCustomerId(customerId);
    }

    // Get Pending Payments
    public List<Payment> getPendingPayments() {

        return paymentRepository.findByStatus("PENDING");
    }

    // Get Payments By Group
    public List<Payment> getPaymentsByGroup(
            Long groupId) {

        return paymentRepository
                .findByCustomerChitGroupId(groupId);
    }

    // Get Payments By Month
    public List<Payment> getPaymentsByMonth(
            String paymentMonth) {

        return paymentRepository
                .findByPaymentMonth(paymentMonth);
    }

    // Get Customer Pending Payments
    public List<Payment> getCustomerPendingPayments(
            Long customerId) {

        return paymentRepository
                .findByCustomerIdAndStatus(
                        customerId,
                        "PENDING");
    }

    // Update Payment
public Payment updatePayment(
        Long id,
        Payment paymentDetails) {

    Payment payment =
            paymentRepository.findById(id)
                    .orElseThrow(() ->
                            new ResourceNotFoundException(
                                    "Payment not found with ID : " + id));

    payment.setAmount(
            paymentDetails.getAmount());

    payment.setPaymentMonth(
            paymentDetails.getPaymentMonth());

    payment.setPaymentDate(
            paymentDetails.getPaymentDate());

    payment.setStatus(
            paymentDetails.getStatus());

    payment.setCustomer(
            paymentDetails.getCustomer());

    return paymentRepository.save(
            payment);
}

    // Delete Payment
    public String deletePayment(Long id) {

        Payment payment = getPaymentById(id);

        paymentRepository.delete(payment);

        return "Payment Deleted Successfully";
    }
}