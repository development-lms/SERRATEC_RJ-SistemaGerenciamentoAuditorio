package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.controller.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.AdditionalHoursRequestService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.admin.AdminHoursRequestService;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping({"/admin/additional-hours-request"})
@AllArgsConstructor
public class AdminHoursRequestController {
    private AdminHoursRequestService adminHoursRequestService;
    private AdditionalHoursRequestService additionalHoursRequestService;

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}/review")
    public ResponseEntity<Void> adminReviewRequest(@PathVariable UUID id,
            @RequestBody AdditionalHoursRequestDTO additionalHoursRequestDTO){
        adminHoursRequestService.adminReviewRequest(id, additionalHoursRequestDTO);

        return ResponseEntity.noContent().build();
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public ResponseEntity<Page<AdditionalHoursResponseDTO>> getAllAdditionalHoursRequest(
            @PageableDefault(
                    size = 20,
                    sort = "name") Pageable pageable){
        var additionalHoursRequest = additionalHoursRequestService.getAllAdditionalHoursRequest(pageable);
        return ResponseEntity.ok(additionalHoursRequest);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping({"/{additionalHoursRequestId}"})
    public ResponseEntity<AdditionalHoursResponseDTO> getAdditionalHoursRequestById(
            @PathVariable UUID additionalHoursRequestId) {
        var additionalHoursRequest = additionalHoursRequestService.getAdditionalHoursRequestById(additionalHoursRequestId);
        return ResponseEntity.ok(additionalHoursRequest);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping({"/user/{userId}"})
    public ResponseEntity<List<AdditionalHoursResponseDTO>> getAllAdditionalHoursRequestsByUserId(
            @PathVariable UUID userId) {
        var additionalHoursRequest = additionalHoursRequestService.getAllAdditionalHoursRequestsByUserId(userId);
        return ResponseEntity.ok(additionalHoursRequest);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping({"/company/{companyId}"})
    public ResponseEntity<List<AdditionalHoursResponseDTO>> getAllAdditionalHoursRequestsByCompanyId(
            @PathVariable UUID companyId) {
        var additionalHoursRequest = additionalHoursRequestService.getAllAdditionalHoursRequestsByCompanyId(companyId);
        return ResponseEntity.ok(additionalHoursRequest);
    }
}
