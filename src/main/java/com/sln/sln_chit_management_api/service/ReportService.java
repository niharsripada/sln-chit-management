package com.sln.sln_chit_management_api.service;

import com.sln.sln_chit_management_api.dto.CollectionReportResponse;
import com.sln.sln_chit_management_api.entity.Payment;
import com.sln.sln_chit_management_api.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class ReportService {

    @Autowired
    private PaymentRepository paymentRepository;

    public CollectionReportResponse
    getMonthlyCollectionReport(String month) {

        List<Payment> payments =
                paymentRepository.findByPaymentMonth(month);

        double totalCollections = 0;

        long totalPaidPayments = 0;

        long totalPendingPayments = 0;

        for (Payment payment : payments) {

            if ("PAID".equalsIgnoreCase(
                    payment.getStatus())) {

                totalCollections +=
                        payment.getAmount();

                totalPaidPayments++;
            }

            if ("PENDING".equalsIgnoreCase(
                    payment.getStatus())) {

                totalPendingPayments++;
            }
        }

        return new CollectionReportResponse(
                month,
                totalCollections,
                totalPaidPayments,
                totalPendingPayments
        );
    }

    public List<Payment>
    getCustomerPaymentHistory(
            Long customerId) {

        return paymentRepository
                .findByCustomerId(customerId);
    }

    public List<Map<String, Object>>
    getMonthlyCollectionData() {

        List<Map<String, Object>> data =
                new ArrayList<>();

        Map<String, Object> jan =
                new HashMap<>();
        jan.put("month", "Jan");
        jan.put("amount", 10000);

        Map<String, Object> feb =
                new HashMap<>();
        feb.put("month", "Feb");
        feb.put("amount", 15000);

        Map<String, Object> mar =
                new HashMap<>();
        mar.put("month", "Mar");
        mar.put("amount", 25000);

        Map<String, Object> apr =
                new HashMap<>();
        apr.put("month", "Apr");
        apr.put("amount", 18000);

        Map<String, Object> may =
                new HashMap<>();
        may.put("month", "May");
        may.put("amount", 22000);

        Map<String, Object> jun =
                new HashMap<>();
        jun.put("month", "Jun");
        jun.put("amount", 15000);

        data.add(jan);
        data.add(feb);
        data.add(mar);
        data.add(apr);
        data.add(may);
        data.add(jun);

        return data;
    }
}