package com.t2m.stem.sistema.de.gestao.de.audit_rio.customer;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import lombok.Data;
import org.hibernate.validator.constraints.br.CNPJ;

@Data
@Entity(name="legal_entity")
public class LegalEntity extends Customer {
    @Column(name="cnpj", nullable = false, unique = true)
    @CNPJ
    private String cnpj;
}
