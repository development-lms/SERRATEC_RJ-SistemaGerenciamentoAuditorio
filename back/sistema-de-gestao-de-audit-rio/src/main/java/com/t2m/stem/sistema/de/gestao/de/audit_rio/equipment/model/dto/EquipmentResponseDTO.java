package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.dto;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.enums.ConservationStatus;

public record EquipmentsDTO(
        String serialNumber,
        String name,
        ConservationStatus conservationStatus,
        Boolean available
) {
}
