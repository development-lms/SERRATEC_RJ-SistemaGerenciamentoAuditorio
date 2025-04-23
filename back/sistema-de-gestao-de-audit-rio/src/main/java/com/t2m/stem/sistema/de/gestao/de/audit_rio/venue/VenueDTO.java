package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import jakarta.persistence.Column;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record VenueDTO(
        @NotNull(message = "Name cannot be null.")
        String name,

        @NotNull(message = "Capacity cannot be null.")
        String capacity,

        @NotNull(message = "Size cannot be null.")
        String size,

        @NotNull(message = "Image cannot be null.")
        String image,

        @NotNull(message = "Parking cannot be null.")
        Boolean parking,

        UUID accessibilityId,

        @Enumerated(EnumType.STRING)
        @Column(name = "venue_type", nullable = true)
        VenueType venueType
) {
}
