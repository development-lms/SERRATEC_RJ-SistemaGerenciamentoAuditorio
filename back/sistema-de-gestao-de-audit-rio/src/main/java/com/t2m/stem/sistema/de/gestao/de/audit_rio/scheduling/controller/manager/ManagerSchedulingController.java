package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.controller.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.enums.SchedulingRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service.ManagerSchedulingService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service.SchedulingService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/manager")
@AllArgsConstructor
public class ManagerSchedulingController {
    private SchedulingService schedulingService;
    private ManagerSchedulingService managerSchedulingService;

    @PreAuthorize("hasRole('MANAGER')")
    @GetMapping({"/scheduling/{status}"})
    public ResponseEntity<Optional<List<SchedulingRegisterRequest>>> getSchedulingByStatus(
            @PathVariable SchedulingRequestStatus status) {
        var scheduling = schedulingService.getSchedulingByStatus(status);
        return ResponseEntity.ok(scheduling);
    }

    @PreAuthorize("hasRole('MANAGER')")
    @PostMapping({"/scheduling"})
    public ResponseEntity<String> schedulingRegistrationRequest(@RequestBody SchedulingRegisterRequestDTO schedulingRegisterRequestDTO) {
        var schedulingRegistrationRequest = managerSchedulingService.managerSchedulingRegistrationRequest(schedulingRegisterRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(schedulingRegistrationRequest);
    }
}
