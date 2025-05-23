package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto;

import jakarta.persistence.Column;

import java.util.UUID;

public record AssignEmployeeToCompanyDTO(
        @Column(name = "email", unique = true)
        String email,

        UUID companyId
) {
}
