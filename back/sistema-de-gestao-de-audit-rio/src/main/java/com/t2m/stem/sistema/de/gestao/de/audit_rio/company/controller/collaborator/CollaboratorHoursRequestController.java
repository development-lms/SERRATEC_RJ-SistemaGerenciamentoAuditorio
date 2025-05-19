package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.controller.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.collaborator.CollaboratorHoursRequestService;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping({"/collaborator/hours-requests"})
@AllArgsConstructor
public class CollaboratorHoursRequestController {
    private CollaboratorHoursRequestService collaboratorHoursRequestService;

    @PreAuthorize("hasRole('COLLABORATOR')")
    @PostMapping
    public ResponseEntity<String> collaboratorRequest(@Valid @RequestBody AdditionalHoursRequestDTO additionalHoursRequestDTO){
        var additionalHoursRequest = collaboratorHoursRequestService.collaboratorRequest(additionalHoursRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(additionalHoursRequest.toString());
    }
}
