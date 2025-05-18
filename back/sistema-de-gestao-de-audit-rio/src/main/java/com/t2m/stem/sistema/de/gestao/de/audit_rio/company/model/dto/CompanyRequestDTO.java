package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.hibernate.validator.constraints.br.CNPJ;

public record CompanyRequestDTO(
        @NotNull(message = "Name cannot be null.")
        @Size(min = 1, max = 100, message = "Name must be between 2 and 100 characters.")
        String name,

        @NotNull(message = "Email cannot be null.")
        @Email(message = "Email should be valid.")
        String email,

        @NotNull(message = "CNPJ cannot be null.")
        @CNPJ(message = "CNPJ should be valid.")
        String cnpj

//        @NotNull(message = "Total hours cannot be null.")
//        double totalHours,
//
//        @NotNull(message = "Venue type hours cannot be null.")
//        double venueTypeHours
        ) {
}
