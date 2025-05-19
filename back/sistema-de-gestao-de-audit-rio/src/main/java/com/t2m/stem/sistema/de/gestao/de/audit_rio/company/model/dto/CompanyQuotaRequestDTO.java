package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto;

import java.time.LocalDateTime;
import java.util.UUID;

public record CompanyQuotaRequestDTO(
        UUID companyId,
        int monthlyLimitHours,
        int consumedHours,
        int additionalHoursApproved,
        LocalDateTime updatedAt
) {
}
