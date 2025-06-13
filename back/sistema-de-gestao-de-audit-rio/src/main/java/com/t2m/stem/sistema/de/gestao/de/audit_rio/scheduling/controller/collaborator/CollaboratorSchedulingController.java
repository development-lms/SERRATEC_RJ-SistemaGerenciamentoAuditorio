package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.controller.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingUpdateDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service.SchedulingService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/collaborator")
@AllArgsConstructor
public class CollaboratorSchedulingController {
    private SchedulingService schedulingService;

    @PreAuthorize("hasRole('COLLABORATOR')")
    @PostMapping({"/scheduling"})
    public ResponseEntity<SchedulingRegisterResponseDTO> schedulingRegistrationRequest(@RequestBody SchedulingRegisterRequestDTO schedulingRegisterRequestDTO) {
        var schedulingRegistrationRequest = schedulingService.schedulingRegistrationRequest(schedulingRegisterRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(schedulingRegistrationRequest);
    }

    @PreAuthorize("hasRole('COLLABORATOR')")
    @PutMapping("/scheduling/{schedulingId}")
    public ResponseEntity<SchedulingRegisterResponseDTO> schedulingUpdateRequest(@PathVariable UUID schedulingId,
                                                                        @RequestBody SchedulingUpdateDTO schedulingUpdateDTO) {
        var scheduling = schedulingService.schedulingUpdateRequest(schedulingId, schedulingUpdateDTO);
        return ResponseEntity.ok(scheduling);
    }

    @PreAuthorize("hasRole('COLLABORATOR')")
    @DeleteMapping("/scheduling/{schedulingId}")
    public ResponseEntity<Void> schedulingDeleteRequest(@PathVariable UUID schedulingId) {
        schedulingService.schedulingDeleteRequest(schedulingId);
        return ResponseEntity.noContent().build();
    }
}
