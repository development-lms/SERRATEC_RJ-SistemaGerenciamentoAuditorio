package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.Venue;
import jakarta.validation.constraints.NotNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.UUID;

@Repository
public interface SchedulingRegisterRequestRepository extends JpaRepository<SchedulingRegisterRequest, UUID> {
    SchedulingRegisterRequest findByStartAtAndEndAtAndVenue(
            @NotNull(message = "Start at cannot be null.") LocalDateTime startAt,
            @NotNull(message = "End at cannot be null.") LocalDateTime endAt,
            Venue venue);
}
