package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import java.util.UUID;

public record VenuesDTO(
        String name,
        String capacity,
        String size,
        String image,
        Boolean parking
) {
}
