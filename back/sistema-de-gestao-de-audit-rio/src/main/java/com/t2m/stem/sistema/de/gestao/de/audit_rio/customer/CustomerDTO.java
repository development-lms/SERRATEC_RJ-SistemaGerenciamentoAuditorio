package com.t2m.stem.sistema.de.gestao.de.audit_rio.customer;

import jakarta.persistence.Column;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

public record CustomerDTO(
        @Column(name="name", nullable = false)
        @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")
        String name,

        @Column(name="email", nullable = false, unique = true)
        @Email
        String email,

        String info
) {
}
