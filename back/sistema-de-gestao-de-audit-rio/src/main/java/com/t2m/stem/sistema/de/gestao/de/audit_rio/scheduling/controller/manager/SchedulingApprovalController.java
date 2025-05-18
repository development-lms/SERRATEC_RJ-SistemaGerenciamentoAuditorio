package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.controller.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service.SchedulingApprovalService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service.SchedulingService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/manager")
@AllArgsConstructor
public class SchedulingApprovalController {
    private SchedulingApprovalService schedulingApprovalService;

    @PreAuthorize("hasRole('MANAGER')")
    @PostMapping({"/scheduling/approve/{id}"})
    public ResponseEntity<String> approveScheduling(@PathVariable UUID id) {
        var scheduling = schedulingApprovalService.approveScheduling(id);
        return ResponseEntity.status(HttpStatus.CREATED).body(scheduling);
    }

    @PreAuthorize("hasRole('MANAGER')")
    @PostMapping({"/scheduling/reject/{id}"})
    public ResponseEntity<String> rejectScheduling(@PathVariable UUID id,
                                                   @RequestBody SchedulingRegisterRequestDTO schedulingRegisterRequestDTO) {
        var scheduling = schedulingApprovalService.rejectScheduling(id, schedulingRegisterRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(scheduling);
    }
}
