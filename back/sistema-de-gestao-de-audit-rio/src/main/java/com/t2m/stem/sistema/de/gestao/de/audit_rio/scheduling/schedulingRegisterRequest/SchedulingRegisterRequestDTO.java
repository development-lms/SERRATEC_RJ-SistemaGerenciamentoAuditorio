package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest;

import jakarta.persistence.Column;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.UUID;

public record SchedulingRegisterRequestDTO(
        @NotNull(message = "Name cannot be null.")
        String name,

        @NotNull(message = "Description cannot be null.")
        String description,

        @NotNull(message = "Start at cannot be null.")
        LocalDateTime startAt,

        @NotNull(message = "End at cannot be null.")
        LocalDateTime endAt,

        @NotNull(message = "Create at cannot be null.")
        LocalDateTime createdAt,

        UUID companyId,

        UUID venueId,

        UUID equipmentsId,

        @Enumerated(EnumType.STRING)
        @Column(nullable = false)
        SchedulingRequestStatus status,

        @Column(name = "decided_by", nullable = false)
        UUID managerId,

        @Column(name = "decided_at", nullable = false)
        Instant decidedAt,

        @Column(name = "rejection_reason")
        String rejectionReason
) {
}
