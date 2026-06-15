package com.sln.sln_chit_management_api.repository;

import com.sln.sln_chit_management_api.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.jpa.repository.Modifying;

import java.util.List;

public interface PaymentRepository
        extends JpaRepository<Payment, Long> {

    List<Payment> findByCustomerId(
            Long customerId);

    List<Payment> findByStatus(
            String status);

    List<Payment> findByCustomerChitGroupId(
            Long groupId);

    List<Payment> findByPaymentMonth(
            String paymentMonth);

    List<Payment> findByCustomerIdAndStatus(
            Long customerId,
            String status);

    // Delete all payments of a customer
    @Modifying
@Transactional
void deleteByCustomer_Id(Long customerId);
}