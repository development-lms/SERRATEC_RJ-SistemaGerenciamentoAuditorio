package com.t2m.stem.sistema.de.gestao.de.audit_rio.customer;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import lombok.Data;
import org.hibernate.validator.constraints.br.CPF;

@Data
@Entity(name="individuals")
public class Individual extends Customer {
    @Column(name="cpf", nullable = false, unique = true)
    @CPF
    private String cpf;
}
