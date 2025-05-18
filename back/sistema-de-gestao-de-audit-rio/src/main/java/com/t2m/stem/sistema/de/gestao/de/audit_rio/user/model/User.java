package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserRole;
import jakarta.persistence.*;
import lombok.Data;

import java.util.UUID;

@Data
@Entity(name = "users")
@Table(
        name = "users",
        uniqueConstraints = {
                // Garante que CPF não se repita na mesma empresa.
                @UniqueConstraint(
                        name = "uk_cpf_company",
                        columnNames = {"cpf", "company_id"}
                )
        }
)
public class User {

    @Id
    @GeneratedValue(generator = "UUID")
    private UUID userId;

    @Column(name = "username", nullable = false)
    private String username;

    @Column(name = "email", unique = true)
    private String email;

    @Column(name = "password", nullable = false)
    private String password;

    @Column(name = "cpf")
    private String cpf;

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = true)
    private Company company;

    @Enumerated(EnumType.STRING)
    @Column(name = "role", nullable = false)
    private UserRole role;

    @Column(name = "photo_url", nullable = true)
    private String photoUrl;

    @Column(name = "phone_number", nullable = true, unique = true)
    private String phoneNumber;

    @Column(name = "rg_number", nullable = false, unique = true)
    private String rgNumber;

    public boolean isManager() {
        return this.role.equals(UserRole.MANAGER);
    }

    public boolean isAdmin() {
        return this.role.equals(UserRole.ADMIN);
    }
}
