package com.t2m.stem.sistema.de.gestao.de.audit_rio.company;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CompanyDTO(
        @NotNull(message = "Name cannot be null.")
        @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")
        String name,

        @NotNull(message = "Email cannot be null.")
        @Email(message = "Email should be valid.")
        String email, //TODO criar mascara email.

        @NotNull(message = "CNPJ cannot be null.")
        String cnpj //TODO criar mascara cnpj.
        ) {
}
