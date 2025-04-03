package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.collaborator;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record CollaboratorDTO(
        @NotNull(message = "Name cannot be null.")
        @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")
        String name,

        @NotNull(message = "Email cannot be null.")
        @Email(message = "Email should be valid.")
        String email,

        @NotNull(message = "CPF cannot be null.")//Fazer mascara para cpf
        String cpf,

        @NotNull(message = "Company ID cannot be null")
        UUID companyId
) {
}
