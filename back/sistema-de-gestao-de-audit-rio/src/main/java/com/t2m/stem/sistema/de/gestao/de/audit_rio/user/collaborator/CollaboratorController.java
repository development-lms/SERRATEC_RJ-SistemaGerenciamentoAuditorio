package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.SchedulingService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/collaborator")
@AllArgsConstructor
public class CollaboratorController {
    private CollaboratorService collaboratorService;
    private SchedulingService schedulingService;

    @PreAuthorize("hasAnyRole('COLLABORATOR')")
    @DeleteMapping({"/users/{userId}/companies/{companyId}"})
    public ResponseEntity<String> exitCompany(@PathVariable UUID userId,
                                              @PathVariable UUID companyId) {
        collaboratorService.exitCompany(userId, companyId);
        return ResponseEntity.ok("User exited company successfully");
    }

    @PreAuthorize("hasAnyRole('COLLABORATOR')")
    @PostMapping({"/scheduling"})
   public ResponseEntity<String> schedulingRegistrationRequest(@RequestBody SchedulingRegisterRequestDTO schedulingRegisterRequestDTO) {
        var schedulingRegistrationRequest = schedulingService.schedulingRegistrationRequest(schedulingRegisterRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(schedulingRegistrationRequest);
    }
}
