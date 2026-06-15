package com.sln.sln_chit_management_api.dto;

public class CollectionReportResponse {

    private String month;
    private double totalCollection;
    private long totalPaidPayments;
    private long totalPendingPayments;

    public CollectionReportResponse() {
    }

    public CollectionReportResponse(
            String month,
            double totalCollection,
            long totalPaidPayments,
            long totalPendingPayments) {

        this.month = month;
        this.totalCollection = totalCollection;
        this.totalPaidPayments = totalPaidPayments;
        this.totalPendingPayments = totalPendingPayments;
    }

    public String getMonth() {
        return month;
    }

    public void setMonth(String month) {
        this.month = month;
    }

    public double getTotalCollection() {
        return totalCollection;
    }

    public void setTotalCollection(double totalCollection) {
        this.totalCollection = totalCollection;
    }

    public long getTotalPaidPayments() {
        return totalPaidPayments;
    }

    public void setTotalPaidPayments(long totalPaidPayments) {
        this.totalPaidPayments = totalPaidPayments;
    }

    public long getTotalPendingPayments() {
        return totalPendingPayments;
    }

    public void setTotalPendingPayments(long totalPendingPayments) {
        this.totalPendingPayments = totalPendingPayments;
    }
}