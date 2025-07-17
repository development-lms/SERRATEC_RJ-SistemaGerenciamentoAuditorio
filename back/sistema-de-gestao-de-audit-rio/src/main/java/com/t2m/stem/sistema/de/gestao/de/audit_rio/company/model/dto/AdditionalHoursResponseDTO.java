package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.AdditionalHoursRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.enums.AdditionalHoursRequestStatus;

import java.util.UUID;

public record AdditionalHoursResponseDTO(
        UUID companyId,
        UUID requesterId,
        double requestedHours,
        String justification,
        AdditionalHoursRequestStatus status,
        boolean isApproved
) {
    public static AdditionalHoursResponseDTO from( AdditionalHoursRequest request ) {
        return new AdditionalHoursResponseDTO(
                request.getCompanyId(),
                request.getRequesterId(),
                request.getRequestedHours(),
                request.getJustification(),
                request.getStatus(),
                request.isApproved()
        );
    }
}
