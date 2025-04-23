package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.admin.AssignEmployeeToCompanyDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRejectedRequest.UserRejectedRequestDTO;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/manager")
@AllArgsConstructor
public class ManagerController {
    private ManagerService managerService;

    @PreAuthorize("hasAnyRole('MANAGER')")
    @PostMapping({"/user/approve/{id}"})
    public ResponseEntity<String> approveUser(@PathVariable UUID id) {
        var user = managerService.approveUser(id);
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }

    @PreAuthorize("hasAnyRole('MANAGER')")
    @PostMapping({"/user/reject/{id}"})
    public ResponseEntity<String> rejectUser(@PathVariable UUID id,
                                             @RequestBody UserRejectedRequestDTO userRejectedRequestDTO) {
        var user = managerService.rejectUser(id, userRejectedRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }

    @PreAuthorize("hasAnyRole('MANAGER')")
    @PostMapping({"/user/approve/approve/{id}"})//TODO: Melhor a url.
    public ResponseEntity<String> assignEmployeeToCompany(@PathVariable UUID id,
                                                     @RequestBody AssignEmployeeToCompanyDTO assignEmployeeToCompanyDTO) {
        var user = managerService.assignEmployeeToCompany(id, assignEmployeeToCompanyDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }

    @PreAuthorize("hasAnyRole('MANAGER')")
    @DeleteMapping({"/users/{userId}/companies/{companyId}"})
    public ResponseEntity<String> removeEmployee(@PathVariable UUID userId,
                                              @PathVariable UUID companyId) {
        managerService.removeEmployee(userId, companyId);
        return ResponseEntity.ok("User exited company successfully");
    }

    @PreAuthorize("hasAnyRole('MANAGER')")
    @PostMapping({"/scheduling/approve/{id}"})
    public ResponseEntity<String> approveScheduling(@PathVariable UUID id) {
        var scheduling = managerService.approveScheduling(id);
        return ResponseEntity.status(HttpStatus.CREATED).body(scheduling);
    }

    @PreAuthorize("hasAnyRole('MANAGER')")
    @PostMapping({"/scheduling/reject/{id}"})
    public ResponseEntity<String> rejectScheduling(@PathVariable UUID id) {
        var scheduling = managerService.rejectScheduling(id);
        return ResponseEntity.status(HttpStatus.CREATED).body(scheduling);
    }
}
