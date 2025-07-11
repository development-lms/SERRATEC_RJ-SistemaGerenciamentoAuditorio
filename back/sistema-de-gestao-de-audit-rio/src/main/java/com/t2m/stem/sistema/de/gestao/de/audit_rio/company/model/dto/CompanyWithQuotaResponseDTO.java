package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.CompanyHoursQuota;

public record CompanyWithQuotaResponseDTO(
        String name,
        String email,
        String cnpj,
        Integer monthlyLimitHours,
        Integer consumedHours,
        Integer additionalHoursApproved

) {
    public static CompanyWithQuotaResponseDTO from(CompanyHoursQuota quota) {
        Company company = quota.getCompany();

        return new CompanyWithQuotaResponseDTO(
                company.getName(),
                company.getEmail(),
                company.getCnpj(),
                quota.getMonthlyLimitHours(),
                quota.getConsumedHours(),
                quota.getAdditionalHoursApproved()
        );
    }
}
