package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.controller.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.CompanyQuotaResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.CompanyHoursQuotaService;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping({"/admin/company-hours-quota"})
@AllArgsConstructor
public class AdminHoursQuotaController {
    private CompanyHoursQuotaService companyHoursQuotaService;

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public ResponseEntity<Page<CompanyQuotaResponseDTO>> getAllCompaniesQuota(
            @PageableDefault(
                    size = 20,
                    sort = "name") Pageable pageable){
        var additionalHoursRequest = companyHoursQuotaService.getAllCompaniesQuota(pageable);
        return ResponseEntity.ok(additionalHoursRequest);
    }


}
