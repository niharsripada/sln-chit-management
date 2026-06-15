package com.sln.sln_chit_management_api.repository;

import com.sln.sln_chit_management_api.entity.ChitGroup;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ChitGroupRepository
        extends JpaRepository<ChitGroup, Long> {

    List<ChitGroup> findByStatus(String status);

    List<ChitGroup> findByGroupNameContainingIgnoreCase(
            String groupName);

    Optional<ChitGroup> findByGroupName(
            String groupName);
}