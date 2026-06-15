package com.sln.sln_chit_management_api.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
//import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import com.fasterxml.jackson.annotation.JsonIgnore;

import java.util.List;

@Entity
@Table(name = "chit_groups")
public class ChitGroup {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Group Name is required")
    @Column(name = "group_name")
    private String groupName;

    @NotNull(message = "Chit Amount is required")
    @Min(value = 1000, message = "Chit Amount must be greater than 1000")
    @Column(name = "chit_amount")
    private Double chitAmount;

    @NotNull(message = "Total Members is required")
    @Min(value = 2, message = "Minimum 2 members required")
    @Column(name = "total_members")
    private Integer totalMembers;

    @NotNull(message = "Duration is required")
    @Min(value = 1, message = "Duration must be greater than 0")
    @Column(name = "duration_months")
    private Integer durationMonths;

    @NotNull(message = "Monthly Installment is required")
    @Column(name = "monthly_installment")
    private Double monthlyInstallment;

    @NotBlank(message = "Start Date is required")
    @Column(name = "start_date")
    private String startDate;

    @NotBlank(message = "Status is required")
    @Column(name = "status")
    private String status;

    @JsonIgnore
@OneToMany(mappedBy = "chitGroup")
private List<Customer> customers;

    public ChitGroup() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getGroupName() {
        return groupName;
    }

    public void setGroupName(String groupName) {
        this.groupName = groupName;
    }

    public Double getChitAmount() {
        return chitAmount;
    }

    public void setChitAmount(Double chitAmount) {
        this.chitAmount = chitAmount;
    }

    public Integer getTotalMembers() {
        return totalMembers;
    }

    public void setTotalMembers(Integer totalMembers) {
        this.totalMembers = totalMembers;
    }

    public Integer getDurationMonths() {
        return durationMonths;
    }

    public void setDurationMonths(Integer durationMonths) {
        this.durationMonths = durationMonths;
    }

    public Double getMonthlyInstallment() {
        return monthlyInstallment;
    }

    public void setMonthlyInstallment(Double monthlyInstallment) {
        this.monthlyInstallment = monthlyInstallment;
    }

    public String getStartDate() {
        return startDate;
    }

    public void setStartDate(String startDate) {
        this.startDate = startDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public List<Customer> getCustomers() {
        return customers;
    }

    public void setCustomers(List<Customer> customers) {
        this.customers = customers;
    }
}