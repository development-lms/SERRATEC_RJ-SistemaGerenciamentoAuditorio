package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.repository;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.dto.VenueResponseDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface VenueRepository extends JpaRepository<Venue, UUID> {
    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.dto.VenueResponseDTO(
            v.name,
            v.capacity,
            v.size,
            v.image,
            v.parking
        )
        FROM venues v
    """)
    Page<VenueResponseDTO> findAllAsVenueDto(Pageable pageable);

    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.dto.VenueResponseDTO(
            v.name,
            v.capacity,
            v.size,
            v.image,
            v.parking
        )
        FROM venues v
        WHERE v.venueId = :venueId
    """)
    Optional<VenueResponseDTO> findByIdAsVenueDto(UUID venueId);

}
