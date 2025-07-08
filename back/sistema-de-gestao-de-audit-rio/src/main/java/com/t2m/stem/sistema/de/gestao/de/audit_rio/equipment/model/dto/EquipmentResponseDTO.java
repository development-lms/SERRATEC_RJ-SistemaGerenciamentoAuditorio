package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.dto;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.Equipment;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.enums.ConservationStatus;

public record EquipmentResponseDTO(
        String serialNumber,
        String name,
        ConservationStatus conservationStatus,
        Boolean available
) {
    public static EquipmentResponseDTO from(Equipment equipment) {
        return new EquipmentResponseDTO(
                equipment.getSerialNumber(),
                equipment.getName(),
                equipment.getConservationStatus(),
                equipment.getAvailable()
        );
    }
}
