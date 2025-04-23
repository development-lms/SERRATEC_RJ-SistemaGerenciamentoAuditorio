package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRejectedRequest;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.RequestStatus;
import jakarta.persistence.*;
import lombok.Data;

import java.time.Instant;
import java.util.UUID;

@Data
@Entity(name = "users_rejected_request")
public class UserRejectedRequest {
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

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = true)
    private Company company;

    @Enumerated(EnumType.STRING)
    @Column(nullable = true)
    private RequestStatus status;

    @Column(name = "decided_by", nullable = true)
    private UUID managerId;

    @Column(name = "decided_at", nullable = true)
    private Instant decidedAt;

    @Column(name = "rejection_reason")
    private String rejectionReason;
}
