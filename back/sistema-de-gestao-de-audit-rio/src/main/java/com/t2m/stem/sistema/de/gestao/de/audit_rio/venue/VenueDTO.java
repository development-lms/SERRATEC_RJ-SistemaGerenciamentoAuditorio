package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import jakarta.validation.constraints.NotNull;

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

        @NotNull(message = "Accessibility cannot be null.")
        String accessibility
) {
}
