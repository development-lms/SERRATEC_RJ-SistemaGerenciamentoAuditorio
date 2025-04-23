package com.t2m.stem.sistema.de.gestao.de.audit_rio.user;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import jakarta.persistence.*;

import java.util.UUID;

public record UserDTO(
        @Column(name = "username", nullable = false)
        String username,

        @Column(name = "email", unique = true)
        String email,

        @Column(name = "password", nullable = false)
        String password,

        @Column(name = "cpf", unique = true)
        String cpf,

        UUID companyId,

        @Enumerated(EnumType.STRING)
        @Column(name = "role", nullable = false)
        UserRole role
) {
}
