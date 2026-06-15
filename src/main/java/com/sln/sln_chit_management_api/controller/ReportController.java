package com.sln.sln_chit_management_api.controller;

import com.sln.sln_chit_management_api.dto.CollectionReportResponse;
import com.sln.sln_chit_management_api.entity.Payment;
import com.sln.sln_chit_management_api.repository.ChitGroupRepository;
import com.sln.sln_chit_management_api.repository.PaymentRepository;
import com.sln.sln_chit_management_api.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/reports")
public class ReportController {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private ChitGroupRepository chitGroupRepository;

    @Autowired
    private ReportService reportService;

    @GetMapping("/collection")
    public CollectionReportResponse getCollectionReport() {

        double totalCollection =
                paymentRepository.findAll()
                        .stream()
                        .mapToDouble(Payment::getAmount)
                        .sum();

        long totalPaidPayments =
                paymentRepository.findAll()
                        .stream()
                        .filter(payment ->
                                "PAID".equalsIgnoreCase(
                                        payment.getStatus()))
                        .count();

        long totalPendingPayments =
                paymentRepository.findAll()
                        .stream()
                        .filter(payment ->
                                "PENDING".equalsIgnoreCase(
                                        payment.getStatus()))
                        .count();

        return new CollectionReportResponse(
                "ALL",
                totalCollection,
                totalPaidPayments,
                totalPendingPayments
        );
    }

    @GetMapping("/payment-status")
    public Map<String, Long> getPaymentStatusReport() {

        long paidPayments =
                paymentRepository.findAll()
                        .stream()
                        .filter(payment ->
                                "PAID".equalsIgnoreCase(
                                        payment.getStatus()))
                        .count();

        long pendingPayments =
                paymentRepository.findAll()
                        .stream()
                        .filter(payment ->
                                "PENDING".equalsIgnoreCase(
                                        payment.getStatus()))
                        .count();

        Map<String, Long> response =
                new HashMap<>();

        response.put("paidPayments",
                paidPayments);

        response.put("pendingPayments",
                pendingPayments);

        return response;
    }

    @GetMapping("/group-status")
    public Map<String, Long> getGroupStatusReport() {

        long activeGroups =
                chitGroupRepository.findAll()
                        .stream()
                        .filter(group ->
                                "ACTIVE".equalsIgnoreCase(
                                        group.getStatus()))
                        .count();

        long completedGroups =
                chitGroupRepository.findAll()
                        .stream()
                        .filter(group ->
                                "COMPLETED".equalsIgnoreCase(
                                        group.getStatus()))
                        .count();

        Map<String, Long> response =
                new HashMap<>();

        response.put("activeGroups",
                activeGroups);

        response.put("completedGroups",
                completedGroups);

        return response;
    }

    @GetMapping("/monthly-collection")
    public List<Map<String, Object>> getMonthlyCollection() {

        return reportService.getMonthlyCollectionData();
    }
}