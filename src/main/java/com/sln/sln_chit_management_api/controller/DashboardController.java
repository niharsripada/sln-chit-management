package com.sln.sln_chit_management_api.controller;

import com.sln.sln_chit_management_api.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/dashboard")
@CrossOrigin("*")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/summary")
    public Object getDashboardSummary() {

        return dashboardService.getDashboardSummary();
    }
}