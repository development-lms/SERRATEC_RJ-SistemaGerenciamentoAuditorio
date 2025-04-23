package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record EquipmentDTO(
        @NotNull(message = "Serial number cannot be null.")
        String serialNumber,

        @NotNull(message = "Name cannot be null.")
        String name,

        @Enumerated(EnumType.STRING)
        @NotNull(message = "Conservation Status cannot be null.")
        ConservationStatus conservationStatus,

        @NotNull(message = "Available status cannot be null.")
        Boolean available
) {
}
