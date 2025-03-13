package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import jakarta.persistence.*;
import lombok.Data;

import java.util.UUID;

@Data
@Entity
public class Collaborator {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID collaboratorId;

    @Column(name="name")
    private String name;

    @Column(name="email", nullable = false , unique = true)
    private String email; //TODO criar mascara email.

    @Column(name="cpf", nullable = false, unique = true)
    private String cpf;//TODO criar mascara cpf.

    @ManyToOne
    @JoinColumn(name = "company_id")
    private Company company;
}
