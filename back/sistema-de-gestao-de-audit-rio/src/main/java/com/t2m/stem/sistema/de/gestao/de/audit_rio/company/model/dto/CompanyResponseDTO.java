package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto;

import jakarta.validation.constraints.Size;

public record CompaniesDTO(
        @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")
        String name,
        String cnpj
) {
}
