package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateEquipmentDTO {
    @NotNull(message = "Serial number cannot be null.")
    private String serialNumber;

    @NotNull(message = "Name cannot be null.")
    private String name;

    @NotNull(message = "Conservation Status cannot be null.")
    private ConservationStatus conservationStatus;

    @NotNull(message = "Available status cannot be null.")
    private Boolean available;

    //@NotNull
    //private Scheduling scheduling;
}
