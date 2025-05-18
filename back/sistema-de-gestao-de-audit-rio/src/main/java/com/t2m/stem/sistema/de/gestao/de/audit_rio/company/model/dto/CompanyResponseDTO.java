package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import jakarta.validation.constraints.Size;

public record CompanyResponseDTO(
        @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")
        String name,
        String cnpj
) {
        public static CompanyResponseDTO from(Company company) {
                return new CompanyResponseDTO(
                        company.getName(),
                        company.getCnpj()
                );
        }
}
