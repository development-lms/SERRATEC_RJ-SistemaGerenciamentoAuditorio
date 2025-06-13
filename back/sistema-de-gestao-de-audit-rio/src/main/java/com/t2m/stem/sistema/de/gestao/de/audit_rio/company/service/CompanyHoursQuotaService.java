package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.CompanyHoursQuota;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.CompanyQuotaResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyHoursQuotaRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@AllArgsConstructor
public class CompanyHoursQuotaService {
    private CompanyHoursQuotaRepository companyHoursQuotaRepository;

    public Page<CompanyQuotaResponseDTO> getAllCompaniesQuota(Pageable pageable) {
        return companyHoursQuotaRepository.findAll(pageable)
                .map(CompanyQuotaResponseDTO::from);
    }

    public CompanyQuotaResponseDTO getCompanyQuotaById(UUID companyQuotaId){
        return companyHoursQuotaRepository.findById(companyQuotaId)
                .map(CompanyQuotaResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Company Hours Quota not found"));
    }

    public CompanyQuotaResponseDTO getCompanyQuotaByCompanyId(UUID companyId){
        return companyHoursQuotaRepository.findByCompanyId(companyId)
                .map(CompanyQuotaResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Company Hours Quota not found"));
    }

    public void addAdditionalHours(UUID companyId, int hours) {
        if (hours <= 0) {
            throw new IllegalArgumentException("Additional hours must be greater than zero");
        }

        CompanyHoursQuota quota = companyHoursQuotaRepository.findByCompanyId(companyId)
                .orElseThrow(() -> new IllegalArgumentException("Company not found: " + companyId));

        quota.setAdditionalHoursApproved(quota.getAdditionalHoursApproved() + hours);
        quota.setUpdatedAt(LocalDateTime.now());

        companyHoursQuotaRepository.save(quota);
    }

    public void releaseHours(Company company, int hours) {
        CompanyHoursQuota quota = getQuota(company);
        int consumedHours = quota.getConsumedHours();
        int result = consumedHours - hours;

        int updated;
        if (result < 0) {
            updated = 0;
        } else {
            updated = result;
        }

        quota.setConsumedHours(updated);
        quota.setUpdatedAt(LocalDateTime.now());
        companyHoursQuotaRepository.save(quota);
    }

    private CompanyHoursQuota getQuota(Company company) {
        return companyHoursQuotaRepository.findByCompany(company)
                .orElseThrow(() -> new RuntimeException("Company quota not found"));
    }
}
