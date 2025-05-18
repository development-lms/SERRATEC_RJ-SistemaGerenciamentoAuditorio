package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompanyDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.subVenue.SubVenue;
import jakarta.validation.constraints.NotNull;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface SchedulingRegisterRequestRepository extends JpaRepository<SchedulingRegisterRequest, UUID> {
    Optional<List<SchedulingRegisterRequest>> findByStatus(SchedulingRequestStatus status);

    @Query("SELECT s FROM SchedulingRegisterRequest s " +
            "WHERE s.venue = :venue " +
            "AND s.startAt = :startAt " +
            "AND s.endAt = :endAt " +
            "AND s.status NOT IN ('REJECTED', 'CANCELLED')")
    Optional<SchedulingRegisterRequest> findExactMatchIfNotRejectedOrCancelled(
            @Param("startAt") LocalDateTime startAt,
            @Param("endAt") LocalDateTime endAt,
            @Param("venue") Venue venue);

    @Query("""
    SELECT s FROM SchedulingRegisterRequest s
    WHERE s.subVenue = :subVenue
    AND s.status NOT IN ('REJECTED', 'CANCELLED')
    AND (
        (s.startAt < :endAt AND s.endAt > :startAt) OR
        (s.startAt = :startAt AND s.endAt = :endAt)
    )
""")
    List<SchedulingRegisterRequest> findConflictingSubVenueSchedules(
            @Param("subVenue") SubVenue subVenue,
            @Param("startAt") LocalDateTime startAt,
            @Param("endAt") LocalDateTime endAt);


 @Query("""
        SELECT CASE WHEN COUNT(s) > 0 THEN TRUE ELSE FALSE END
        FROM SchedulingRegisterRequest s
        WHERE s.subVenue = :subVenue
        AND s.status IN :statuses
        AND (
            (s.startAt < :endAt AND s.endAt > :startAt) OR
            (s.startAt = :startAt AND s.endAt = :endAt)
        )
    """)
        boolean existsBySubVenueAndOverlappingPeriod(
                @Param("subVenue") SubVenue subVenue,
                @Param("startAt") LocalDateTime startAt,
                @Param("endAt") LocalDateTime endAt,
                @Param("statuses") List<SchedulingRequestStatus> statuses);

    @Query("""
    SELECT CASE WHEN COUNT(s) > 0 THEN TRUE ELSE FALSE END
    FROM SchedulingRegisterRequest s
    WHERE s.venue = :venue
    AND s.subVenue IS NULL
    AND s.status IN :statuses
    AND (
        (s.startAt < :endAt AND s.endAt > :startAt) OR
        (s.startAt = :startAt AND s.endAt = :endAt)
    )
""")
    boolean existsByVenueAndOverlappingPeriod(
            @Param("venue") Venue venue,
            @Param("startAt") LocalDateTime startAt,
            @Param("endAt") LocalDateTime endAt,
            @Param("statuses") List<SchedulingRequestStatus> statuses);


    @Query("SELECT s FROM SchedulingRegisterRequest s WHERE s.company.companyId = :companyId AND s.startAt BETWEEN :start AND :end")
    List<SchedulingRegisterRequest> findByCompanyIdAndDateRange(UUID companyId, LocalDateTime start, LocalDateTime end);
}
