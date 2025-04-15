package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompaniesDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO;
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
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.VenuesDTO(
            v.name,
            v.capacity,
            v.size,
            v.image,
            v.parking,
            v.accessibilityy
        )
        FROM venues v
    """)
    Page<VenuesDTO> findAllAsVenueDto(Pageable pageable);

    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.VenuesDTO(
            v.name,
            v.capacity,
            v.size,
            v.image,
            v.parking,
            v.accessibilityy
        )
        FROM venues v
        WHERE v.venueId = :venueId
    """)
    Optional<VenuesDTO> findByIdAsVenueDto(UUID venueId);

}
