package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.dto;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.Equipment;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.enums.ConservationStatus;

import java.util.UUID;

public record EquipmentResponseDTO(
        UUID equipmentId,
        String serialNumber,
        String name,
        ConservationStatus conservationStatus,
        Boolean available
) {
    public static EquipmentResponseDTO from(Equipment equipment) {
        return new EquipmentResponseDTO(
                equipment.getEquipmentId(),
                equipment.getSerialNumber(),
                equipment.getName(),
                equipment.getConservationStatus(),
                equipment.getAvailable()
        );
    }
}
