package com.t2m.stem.sistema.de.gestao.de.audit_rio.company;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.collaborator.Collaborator;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;
import java.util.UUID;

@Data
@Entity(name="companies")
public class Company {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID companyId;

    @Column(name="email", nullable = false, unique = true)
    private String email; //TODO criar mascara email.

//    @Column(name="collaborators", nullable = false)
//    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL, orphanRemoval = true)
//    private List<Collaborator> collaborator;

    @Column(name="cnpj", nullable = false, unique = true)
    private String cnpj; //TODO criar mascara cnpj.
}
