package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.Scheduling;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service.SchedulingService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/collaborator")
@AllArgsConstructor
public class CollaboratorController {
    private CollaboratorService collaboratorService;
    private SchedulingService schedulingService;

//    @PreAuthorize("hasRole('COLLABORATOR')")
//    @DeleteMapping({"/users/{userId}/companies/{companyId}"})
//    public ResponseEntity<String> exitCompany(@PathVariable UUID userId,
//                                              @PathVariable UUID companyId) {
//        collaboratorService.exitCompany(userId, companyId);
//        return ResponseEntity.ok("User exited company successfully");
//    }

//    @PreAuthorize("hasRole('COLLABORATOR')")
//    @PostMapping({"/scheduling"})
//   public ResponseEntity<String> schedulingRegistrationRequest(@RequestBody SchedulingRegisterRequestDTO schedulingRegisterRequestDTO) {
//        var schedulingRegistrationRequest = schedulingService.schedulingRegistrationRequest(schedulingRegisterRequestDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(schedulingRegistrationRequest);
//    }
//
//    @PreAuthorize("hasRole('COLLABORATOR')")
//    @PutMapping("/scheduling/{schedulingId}")
//    public ResponseEntity<Optional<Scheduling>> schedulingUpdateRequest(@PathVariable UUID schedulingId,
//                                                              @RequestBody SchedulingRegisterRequestDTO schedulingRegisterRequestDTO) {
//        var scheduling = schedulingService.schedulingUpdateRequest(schedulingId, schedulingRegisterRequestDTO);
//        return ResponseEntity.ok(scheduling);
//    }

//    @PreAuthorize("hasRole('COLLABORATOR')")
//    @DeleteMapping("/scheduling/{schedulingId}")
//    public ResponseEntity<String> schedulingDeleteRequest(@PathVariable UUID schedulingId) {
//        var scheduling = schedulingService.schedulingDeleteRequest(schedulingId);
//        return ResponseEntity.status(HttpStatus.OK).body(scheduling);
//    }

}
