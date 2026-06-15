package com.sln.sln_chit_management_api.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "auctions")
@JsonIgnoreProperties({
        "hibernateLazyInitializer",
        "handler"
})
public class Auction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Auction Month is required")
    private String auctionMonth;

    @NotNull(message = "Bid Amount is required")
    @Min(value = 1, message = "Bid Amount must be greater than 0")
    private Double bidAmount;

    @NotBlank(message = "Auction Date is required")
    private String auctionDate;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "customer_id")
    private Customer winner;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "group_id")
    private ChitGroup chitGroup;

    public Auction() {
    }

    public Long getId() {
        return id;
    }

    public String getAuctionMonth() {
        return auctionMonth;
    }

    public void setAuctionMonth(String auctionMonth) {
        this.auctionMonth = auctionMonth;
    }

    public Double getBidAmount() {
        return bidAmount;
    }

    public void setBidAmount(Double bidAmount) {
        this.bidAmount = bidAmount;
    }

    public String getAuctionDate() {
        return auctionDate;
    }

    public void setAuctionDate(String auctionDate) {
        this.auctionDate = auctionDate;
    }

    public Customer getWinner() {
        return winner;
    }

    public void setWinner(Customer winner) {
        this.winner = winner;
    }

    public ChitGroup getChitGroup() {
        return chitGroup;
    }

    public void setChitGroup(ChitGroup chitGroup) {
        this.chitGroup = chitGroup;
    }
}