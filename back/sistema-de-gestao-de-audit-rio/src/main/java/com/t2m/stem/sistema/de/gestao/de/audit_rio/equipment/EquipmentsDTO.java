package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

public record EquipmentsDTO(
        String serialNumber,
        String name,
        ConservationStatus conservationStatus,
        Boolean available
) {
}
