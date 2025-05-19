package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.controller.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.manager.ManagerHoursRequestService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping({"/manager/hours-requests"})
@AllArgsConstructor
public class ManagerHoursRequestController {
    private ManagerHoursRequestService managerHoursRequestService;

    @PreAuthorize("hasRole('MANAGER')")
    @PostMapping
    public ResponseEntity<String> collaboratorRequest(@Valid @RequestBody AdditionalHoursRequestDTO additionalHoursRequestDTO){
        var additionalHoursRequest = managerHoursRequestService.managerDirectRequest(additionalHoursRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(additionalHoursRequest.toString());
    }

    @PreAuthorize("hasRole('MANAGER')")
    @PutMapping("/review")
    public ResponseEntity<Void> managerReviewRequest(
            @RequestBody AdditionalHoursRequestDTO additionalHoursRequestDTO){
        managerHoursRequestService.managerReviewRequest(additionalHoursRequestDTO);

        return ResponseEntity.noContent().build();
    }
}
