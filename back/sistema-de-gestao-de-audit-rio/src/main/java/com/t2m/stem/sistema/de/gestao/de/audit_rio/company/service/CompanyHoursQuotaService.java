package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.CompanyHoursQuota;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyHoursQuotaRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@AllArgsConstructor
public class CompanyHoursQuotaService {
    private CompanyHoursQuotaRepository companyHoursQuotaRepository;

    public void addAdditionalHours(UUID companyId, double hours) {
        if (hours <= 0) {
            throw new IllegalArgumentException("Additional hours must be greater than zero");
        }

        CompanyHoursQuota quota = companyHoursQuotaRepository.findByCompanyId(companyId)
                .orElseThrow(() -> new IllegalArgumentException("Company not found: " + companyId));

        quota.setAdditionalHoursApproved(quota.getAdditionalHoursApproved() + hours);
        quota.setUpdatedAt(LocalDateTime.now());

        companyHoursQuotaRepository.save(quota);
    }

    public void releaseHours(Company company, double hours) {
        CompanyHoursQuota quota = getQuota(company);
        double consumedHours = quota.getConsumedHours();
        double result = consumedHours - hours;

        double updated;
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
