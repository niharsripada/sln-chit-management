package com.sln.sln_chit_management_api.repository;

import com.sln.sln_chit_management_api.entity.Auction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.jpa.repository.Modifying;

import java.util.List;

public interface AuctionRepository
        extends JpaRepository<Auction, Long> {

    List<Auction> findByChitGroupId(
            Long groupId);

    List<Auction> findByWinnerId(
            Long customerId);

    List<Auction> findByAuctionMonth(
            String auctionMonth);

    // Delete auctions by customer
    @Modifying
@Transactional
void deleteByWinner_Id(Long winnerId);

@Modifying
@Transactional
void deleteByChitGroup_Id(Long groupId);
}