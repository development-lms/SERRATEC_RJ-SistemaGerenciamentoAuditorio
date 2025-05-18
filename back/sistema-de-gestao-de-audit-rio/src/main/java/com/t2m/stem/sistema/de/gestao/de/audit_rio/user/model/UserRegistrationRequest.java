package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.RequestStatus;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Entity(name = "users_registration_request")
@Table(
        name = "users_registration_request",
        uniqueConstraints = {
                // Garante que CPF não se repita na mesma empresa.
                @UniqueConstraint(
                        name = "uk_cpf_company",
                        columnNames = {"cpf", "company_id"}
                )
        }
)
public class UserRegistrationRequest {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID id;

    @Column(name = "username", nullable = false)
    private String username;

    @Column(name = "email", unique = true)
    private String email;

    @Column(name = "password", nullable = false)
    private String password;

    @Column(name = "cpf", unique = true)
    private String cpf;

    @Column(name = "photo_url", nullable = true)
    private String photoUrl;

    @Column(name = "phone_number", nullable = true, unique = true)
    private String phoneNumber;

    @Column(name = "rg_number", nullable = false, unique = true)
    private String rgNumber;

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = true)
    private Company company;

    @Enumerated(EnumType.STRING)
    @Column(nullable = true)
    private RequestStatus status;

    @Column(name = "decided_by", nullable = true)
    private UUID managerId;

    @Column(name = "decided_at", nullable = true)
    private LocalDateTime decidedAt;

    @Column(name = "rejection_reason")
    private String rejectionReason;
}
