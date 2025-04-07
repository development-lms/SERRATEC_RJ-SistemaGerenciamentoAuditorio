package com.t2m.stem.sistema.de.gestao.de.audit_rio.customer;

import jakarta.persistence.Column;

public record LegalEntityDTO(
        @Column(name="cnpj", nullable = false, unique = true)
        String cnpj
) {
}
