package com.sln.sln_chit_management_api.service;

import com.sln.sln_chit_management_api.entity.Auction;
import com.sln.sln_chit_management_api.exception.ResourceNotFoundException;
import com.sln.sln_chit_management_api.repository.AuctionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuctionService {

    @Autowired
    private AuctionRepository auctionRepository;

    // Save Auction
    public Auction saveAuction(Auction auction) {
        return auctionRepository.save(auction);
    }

    // Get All Auctions
    public List<Auction> getAllAuctions() {
        return auctionRepository.findAll();
    }

    // Get Auction By ID
    public Auction getAuctionById(Long id) {

        return auctionRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Auction not found with ID : " + id));
    }

    // Get Auctions By Group
    public List<Auction> getAuctionsByGroup(Long groupId) {

        return auctionRepository.findByChitGroupId(groupId);
    }

    // Get Auctions By Winner
    public List<Auction> getAuctionsByWinner(Long customerId) {

        return auctionRepository.findByWinnerId(customerId);
    }

    // Get Auctions By Month
    public List<Auction> getAuctionsByMonth(
            String auctionMonth) {

        return auctionRepository.findByAuctionMonth(
                auctionMonth);
    }

    // Update Auction
    public Auction updateAuction(
            Long id,
            Auction auctionDetails) {

        Auction auction = getAuctionById(id);

        auction.setAuctionMonth(
                auctionDetails.getAuctionMonth());

        auction.setBidAmount(
                auctionDetails.getBidAmount());

        auction.setAuctionDate(
                auctionDetails.getAuctionDate());

        auction.setWinner(
                auctionDetails.getWinner());

        auction.setChitGroup(
                auctionDetails.getChitGroup());

        return auctionRepository.save(auction);
    }

    // Delete Auction
    public String deleteAuction(Long id) {

        Auction auction = getAuctionById(id);

        auctionRepository.delete(auction);

        return "Auction Deleted Successfully";
    }
}