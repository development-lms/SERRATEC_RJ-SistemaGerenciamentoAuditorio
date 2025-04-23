package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRejectedRequest;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.RequestStatus;
import jakarta.persistence.*;

import java.time.Instant;
import java.util.UUID;

public record UserRejectedRequestDTO(
        @Column(name = "username", nullable = false)
        String username,

        @Column(name = "email", unique = true)
        String email,

        @Column(name = "password", nullable = false)
        String password,

        @Column(name = "cpf", unique = true)
        String cpf,

        @ManyToOne
        @JoinColumn(name = "company_id", nullable = true)
        Company company,

        @Enumerated(EnumType.STRING)
        @Column(nullable = false)
        RequestStatus status,

        @Column(name = "decided_by", nullable = false)
        UUID managerId,

        @Column(name = "decided_at", nullable = false)
        Instant decidedAt,

        @Column(name = "rejection_reason")
        String rejectionReason
) {
}
