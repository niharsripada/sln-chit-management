package com.sln.sln_chit_management_api.controller;

import com.sln.sln_chit_management_api.entity.ChitGroup;
import com.sln.sln_chit_management_api.service.ChitGroupService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/groups")
public class ChitGroupController {

    @Autowired
    private ChitGroupService chitGroupService;

    // Get All Groups
    @GetMapping
    public List<ChitGroup> getAllGroups() {
        return chitGroupService.getAllGroups();
    }

    // Get Group By ID
    @GetMapping("/{id}")
    public ChitGroup getGroupById(
            @PathVariable Long id) {

        return chitGroupService.getGroupById(id);
    }

    // Create Group
    @PostMapping
    public ChitGroup createGroup(
            @RequestBody ChitGroup group) {

        return chitGroupService.saveGroup(group);
    }

    // Search Group By Status
    @GetMapping("/status/{status}")
    public List<ChitGroup> getGroupsByStatus(
            @PathVariable String status) {

        return chitGroupService.getGroupsByStatus(status);
    }

    // Search Group By Name
    @GetMapping("/search/{groupName}")
    public List<ChitGroup> getGroupsByName(
            @PathVariable String groupName) {

        return chitGroupService.getGroupsByName(groupName);
    }

    // Update Group
    @PutMapping("/{id}")
    public ChitGroup updateGroup(
            @PathVariable Long id,
            @RequestBody ChitGroup group) {

        return chitGroupService.updateGroup(id, group);
    }

    // Delete Group
    @DeleteMapping("/{id}")
    public String deleteGroup(
            @PathVariable Long id) {

        return chitGroupService.deleteGroup(id);
    }
}