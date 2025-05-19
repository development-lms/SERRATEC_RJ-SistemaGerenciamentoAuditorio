package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import jakarta.persistence.*;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.List;
import java.util.UUID;

@Data
@Entity(name="companies")
public class Company {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID companyId;

    @Column(name="name", nullable = false)
    @Size(min = 1, max = 100, message = "Name must be between 2 and 100 characters.")
    private String name;

    @Column(name="email", nullable = false, unique = true)
    private String email; //TODO criar mascara email.

    @OneToMany(mappedBy = "company", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<User> users;

    @Column(name="cnpj", nullable = false, unique = true)
    private String cnpj; //TODO criar mascara cnpj.

//    @Column(name="venue_type_hours", nullable = false)
//    private double venueTypeHours;
//
//    @Column(name="total_hours", nullable = false)
//    private double totalHours;
}
