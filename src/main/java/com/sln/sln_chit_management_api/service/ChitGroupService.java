package com.sln.sln_chit_management_api.service;

import com.sln.sln_chit_management_api.entity.ChitGroup;
import com.sln.sln_chit_management_api.exception.ResourceNotFoundException;
import com.sln.sln_chit_management_api.repository.AuctionRepository;
import com.sln.sln_chit_management_api.repository.ChitGroupRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.sln.sln_chit_management_api.entity.Customer;
import com.sln.sln_chit_management_api.repository.CustomerRepository;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ChitGroupService {

    @Autowired
    private ChitGroupRepository chitGroupRepository;

    @Autowired
    private AuctionRepository auctionRepository;

    @Autowired
    private CustomerRepository customerRepository;

    // Get All Groups
    public List<ChitGroup> getAllGroups() {
        return chitGroupRepository.findAll();
    }

    // Get Group By ID
    public ChitGroup getGroupById(Long id) {

        return chitGroupRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Chit Group not found with ID : " + id));
    }

    // Save Group
    public ChitGroup saveGroup(ChitGroup group) {

        chitGroupRepository.findByGroupName(
                group.getGroupName())
                .ifPresent(existingGroup -> {
                    throw new RuntimeException(
                            "Group Name Already Exists");
                });

        return chitGroupRepository.save(group);
    }

    // Search By Status
    public List<ChitGroup> getGroupsByStatus(
            String status) {

        return chitGroupRepository.findByStatus(status);
    }

    // Search By Name
    public List<ChitGroup> getGroupsByName(
            String groupName) {

        return chitGroupRepository
                .findByGroupNameContainingIgnoreCase(
                        groupName);
    }

    // Update Group
    public ChitGroup updateGroup(
            Long id,
            ChitGroup groupDetails) {

        ChitGroup group =
                chitGroupRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Chit Group not found with ID : " + id));

        group.setGroupName(groupDetails.getGroupName());
        group.setChitAmount(groupDetails.getChitAmount());
        group.setTotalMembers(groupDetails.getTotalMembers());
        group.setDurationMonths(groupDetails.getDurationMonths());
        group.setMonthlyInstallment(groupDetails.getMonthlyInstallment());
        group.setStartDate(groupDetails.getStartDate());
        group.setStatus(groupDetails.getStatus());

        return chitGroupRepository.save(group);
    }

    // Delete Group
    @Transactional
    public String deleteGroup(Long id) {

        ChitGroup group =
                chitGroupRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Chit Group not found with ID : " + id));

        try {

                // Remove group from customers first
List<Customer> customers =
        customerRepository.findByChitGroup_Id(id);

for (Customer customer : customers) {

    customer.setChitGroup(null);

    customerRepository.save(customer);
}

// Delete auctions
auctionRepository.deleteByChitGroup_Id(id);

// Delete group
chitGroupRepository.delete(group);
            return "Chit Group Deleted Successfully";

        } catch (Exception e) {

            e.printStackTrace();

            return e.getMessage();
        }
    }
}