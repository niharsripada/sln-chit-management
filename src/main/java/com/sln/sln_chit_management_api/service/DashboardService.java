package com.sln.sln_chit_management_api.service;

import com.sln.sln_chit_management_api.dto.CollectionReportResponse;
import com.sln.sln_chit_management_api.dto.DashboardResponse;
import com.sln.sln_chit_management_api.entity.Payment;
import com.sln.sln_chit_management_api.repository.AuctionRepository;
import com.sln.sln_chit_management_api.repository.ChitGroupRepository;
import com.sln.sln_chit_management_api.repository.CustomerRepository;
import com.sln.sln_chit_management_api.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private ChitGroupRepository chitGroupRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private AuctionRepository auctionRepository;

    public DashboardResponse getDashboardSummary() {

        Long totalCustomers =
                customerRepository.count();

        Long totalGroups =
                chitGroupRepository.count();

        Long totalPayments =
                paymentRepository.count();

        Long pendingPayments =
                (long) paymentRepository
                        .findByStatus("PENDING")
                        .size();

        Long totalAuctions =
                auctionRepository.count();

        Double totalCollection =
                paymentRepository.findAll()
                        .stream()
                        .mapToDouble(Payment::getAmount)
                        .sum();

        Long activeGroups =
                (long) chitGroupRepository.findAll()
                        .stream()
                        .filter(group ->
                                "ACTIVE".equalsIgnoreCase(
                                        group.getStatus()))
                        .count();

        Long completedGroups =
                (long) chitGroupRepository.findAll()
                        .stream()
                        .filter(group ->
                                "COMPLETED".equalsIgnoreCase(
                                        group.getStatus()))
                        .count();

        return new DashboardResponse(
                totalCustomers,
                totalGroups,
                totalPayments,
                pendingPayments,
                totalAuctions,
                totalCollection,
                activeGroups,
                completedGroups
        );
    }

    public CollectionReportResponse getCollectionReport(
            String month) {

        List<Payment> payments =
                paymentRepository.findByPaymentMonth(month);

        double totalCollections = 0;

        long paidCount = 0;

        long pendingCount = 0;

        for (Payment payment : payments) {

            if ("PAID".equalsIgnoreCase(
                    payment.getStatus())) {

                totalCollections += payment.getAmount();

                paidCount++;
            }

            if ("PENDING".equalsIgnoreCase(
                    payment.getStatus())) {

                pendingCount++;
            }
        }

        return new CollectionReportResponse(
                month,
                totalCollections,
                paidCount,
                pendingCount
        );
    }
}