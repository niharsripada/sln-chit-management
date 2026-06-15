package com.sln.sln_chit_management_api.dto;

public class DashboardResponse {

    private Long totalCustomers;
    private Long totalGroups;
    private Long totalPayments;
    private Long pendingPayments;
    private Long totalAuctions;

    private Double totalCollection;

    private Long activeGroups;

    private Long completedGroups;

    public DashboardResponse() {
    }

    public DashboardResponse(
            Long totalCustomers,
            Long totalGroups,
            Long totalPayments,
            Long pendingPayments,
            Long totalAuctions,
            Double totalCollection,
            Long activeGroups,
            Long completedGroups) {

        this.totalCustomers = totalCustomers;
        this.totalGroups = totalGroups;
        this.totalPayments = totalPayments;
        this.pendingPayments = pendingPayments;
        this.totalAuctions = totalAuctions;
        this.totalCollection = totalCollection;
        this.activeGroups = activeGroups;
        this.completedGroups = completedGroups;
    }

    public Long getTotalCustomers() {
        return totalCustomers;
    }

    public void setTotalCustomers(Long totalCustomers) {
        this.totalCustomers = totalCustomers;
    }

    public Long getTotalGroups() {
        return totalGroups;
    }

    public void setTotalGroups(Long totalGroups) {
        this.totalGroups = totalGroups;
    }

    public Long getTotalPayments() {
        return totalPayments;
    }

    public void setTotalPayments(Long totalPayments) {
        this.totalPayments = totalPayments;
    }

    public Long getPendingPayments() {
        return pendingPayments;
    }

    public void setPendingPayments(Long pendingPayments) {
        this.pendingPayments = pendingPayments;
    }

    public Long getTotalAuctions() {
        return totalAuctions;
    }

    public void setTotalAuctions(Long totalAuctions) {
        this.totalAuctions = totalAuctions;
    }

    public Double getTotalCollection() {
        return totalCollection;
    }

    public void setTotalCollection(Double totalCollection) {
        this.totalCollection = totalCollection;
    }

    public Long getActiveGroups() {
        return activeGroups;
    }

    public void setActiveGroups(Long activeGroups) {
        this.activeGroups = activeGroups;
    }

    public Long getCompletedGroups() {
        return completedGroups;
    }

    public void setCompletedGroups(Long completedGroups) {
        this.completedGroups = completedGroups;
    }
}