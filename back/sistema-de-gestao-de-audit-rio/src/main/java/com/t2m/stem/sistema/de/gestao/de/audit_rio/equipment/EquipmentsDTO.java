package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

import jakarta.validation.constraints.NotNull;

public record EquipmentsDTO(
        String serialNumber,
        String name,
        ConservationStatus conservationStatus,
        Boolean available
) {
}
