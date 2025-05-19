package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.controller.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.AdditionalHoursRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.admin.AdminHoursRequestService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping({"/admin/hours-request"})
@AllArgsConstructor
public class AdminHoursRequestController {
    private AdminHoursRequestService adminHoursRequestService;

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}/review")
    public ResponseEntity<Void> adminReviewRequest(@PathVariable UUID id,
            @RequestBody AdditionalHoursRequestDTO additionalHoursRequestDTO){
        adminHoursRequestService.adminReviewRequest(id, additionalHoursRequestDTO);

        return ResponseEntity.noContent().build();
    }
}
