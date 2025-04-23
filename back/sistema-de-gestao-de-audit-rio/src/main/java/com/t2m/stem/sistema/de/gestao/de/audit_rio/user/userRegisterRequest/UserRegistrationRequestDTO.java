package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import jakarta.persistence.*;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.UUID;

public record UserRegistrationRequestDTO(
        @Column(name = "username", nullable = false)
        String username,

        @Column(name = "email", unique = true)
        String email,

        @Column(name = "password", nullable = false)
        String password,

        @Column(name = "cpf")
        String cpf,

        UUID companyId,

        @Enumerated(EnumType.STRING)
        @Column(nullable = false)
        RequestStatus status,

        @Column(name = "decided_by", nullable = false)
        UUID managerId,

        @Column(name = "decided_at", nullable = false)
        LocalDateTime decidedAt,

        @Column(name = "rejection_reason")
        String rejectionReason
) {
}
