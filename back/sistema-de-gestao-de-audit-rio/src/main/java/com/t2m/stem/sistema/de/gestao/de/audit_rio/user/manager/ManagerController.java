package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service.SchedulingService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.enums.SchedulingRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service.SchedulingApprovalService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.service.manager.UserApprovalService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/manager")
@AllArgsConstructor
public class ManagerController {
    private ManagerService managerService;
    private SchedulingService schedulingService;
    private SchedulingApprovalService schedulingApprovalService;
    private UserApprovalService userApprovalService;

//    @PreAuthorize("hasRole('MANAGER')")
//    @PostMapping({"/user/approve/{id}"})
//    public ResponseEntity<String> approveUser(@PathVariable UUID id) {
//        var user = userApprovalService.approveUser(id);
//        return ResponseEntity.status(HttpStatus.CREATED).body(user);
//    }
//
//    @PreAuthorize("hasRole('MANAGER')")
//    @PostMapping({"/user/reject/{id}"})
//    public ResponseEntity<String> rejectUser(@PathVariable UUID id,
//                                             @RequestBody UserRejectedRequestDTO userRejectedRequestDTO) {
//        var user = userApprovalService.rejectUser(id, userRejectedRequestDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(user);
//    }
//
//    @PreAuthorize("hasRole('MANAGER')")
//    @PostMapping({"/user/approve/approve/{id}"})//TODO: Melhor a url.
//    public ResponseEntity<String> assignEmployeeToCompany(@PathVariable UUID id,
//                                                     @RequestBody AssignEmployeeToCompanyDTO assignEmployeeToCompanyDTO) {
//        var user = managerService.assignEmployeeToCompany(id, assignEmployeeToCompanyDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(user);
//    }
//
//    @PreAuthorize("hasRole('MANAGER')")
//    @DeleteMapping({"/users/{userId}/companies/{companyId}"})
//    public ResponseEntity<String> removeEmployee(@PathVariable UUID userId,
//                                              @PathVariable UUID companyId) {
//        managerService.removeEmployee(userId, companyId);
//        return ResponseEntity.ok("User exited company successfully");
//    }

//    @PreAuthorize("hasRole('MANAGER')")
//    @GetMapping({"/users/{status}"})
//    public ResponseEntity<Optional<List<UserRegistrationRequest>>> getUsersByStatus(@PathVariable RequestStatus status) {
//        var users = userService.getUserByStatus(status);
//        return ResponseEntity.ok(users);
//    }


//    @PreAuthorize("hasRole('MANAGER')")
//    @PostMapping({"/scheduling/approve/{id}"})
//    public ResponseEntity<String> approveScheduling(@PathVariable UUID id) {
//        var scheduling = schedulingApprovalService.approveScheduling(id);
//        return ResponseEntity.status(HttpStatus.CREATED).body(scheduling);
//    }
//
//    @PreAuthorize("hasRole('MANAGER')")
//    @PostMapping({"/scheduling/reject/{id}"})
//    public ResponseEntity<String> rejectScheduling(@PathVariable UUID id,
//                                                   @RequestBody SchedulingRegisterRequestDTO schedulingRegisterRequestDTO) {
//        var scheduling = schedulingApprovalService.rejectScheduling(id, schedulingRegisterRequestDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(scheduling);
//    }

//    @PreAuthorize("hasRole('MANAGER')")
//    @GetMapping({"/scheduling/{status}"})
//    public ResponseEntity<Optional<List<SchedulingRegisterRequest>>> getSchedulingByStatus(
//            @PathVariable SchedulingRequestStatus status) {
//        var scheduling = schedulingService.getSchedulingByStatus(status);
//        return ResponseEntity.ok(scheduling);
//    }
}
