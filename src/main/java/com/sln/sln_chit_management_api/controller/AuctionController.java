package com.sln.sln_chit_management_api.controller;

import com.sln.sln_chit_management_api.entity.Auction;
import com.sln.sln_chit_management_api.service.AuctionService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/auctions")
public class AuctionController {

    @Autowired
    private AuctionService auctionService;

    // Create Auction
    @PostMapping
    public Auction saveAuction(
            @Valid @RequestBody Auction auction) {

        return auctionService.saveAuction(auction);
    }

    // Get All Auctions
    @GetMapping
    public List<Auction> getAllAuctions() {

        return auctionService.getAllAuctions();
    }

    // Get Auction By ID
    @GetMapping("/{id}")
    public Auction getAuctionById(
            @PathVariable Long id) {

        return auctionService.getAuctionById(id);
    }

    // Get Auctions By Group
    @GetMapping("/group/{groupId}")
    public List<Auction> getAuctionsByGroup(
            @PathVariable Long groupId) {

        return auctionService.getAuctionsByGroup(groupId);
    }

    // Get Auctions By Winner
    @GetMapping("/winner/{customerId}")
    public List<Auction> getAuctionsByWinner(
            @PathVariable Long customerId) {

        return auctionService.getAuctionsByWinner(customerId);
    }

    // Get Auctions By Month
    @GetMapping("/month/{auctionMonth}")
    public List<Auction> getAuctionsByMonth(
            @PathVariable String auctionMonth) {

        return auctionService.getAuctionsByMonth(auctionMonth);
    }

    // Update Auction
    @PutMapping("/{id}")
    public Auction updateAuction(
            @PathVariable Long id,
            @Valid @RequestBody Auction auction) {

        return auctionService.updateAuction(id, auction);
    }

    // Delete Auction
    @DeleteMapping("/{id}")
    public String deleteAuction(
            @PathVariable Long id) {

        return auctionService.deleteAuction(id);
    }
}