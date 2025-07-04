package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.CompanyQuotaResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyHoursQuotaRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class ManagerCompanyQuotaService {
    private CompanyHoursQuotaRepository companyHoursQuotaRepository;

    public CompanyQuotaResponseDTO getCompanyQuotaById(UUID companyQuotaId){
        return companyHoursQuotaRepository.findById(companyQuotaId)
                .map(CompanyQuotaResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Company Hours Quota not found"));
    }
}
