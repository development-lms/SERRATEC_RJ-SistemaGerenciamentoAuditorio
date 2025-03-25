package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.Scheduling;
import jakarta.persistence.*;
import lombok.Data;

import java.util.UUID;

@Data
@Entity(name="equipments")
public class Equipment {

    @Id
    @GeneratedValue(generator = "UUID")
    private UUID equipmentId;

    @Column(name = "serial_numbers", nullable = false, unique = true)
    private String serialNumber;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "conservation_status", nullable = false)
    private ConservationStatus conservationStatus;

    @Column(name = "available", nullable = false)
    private Boolean available;

    @ManyToOne
    @JoinColumn(name = "id_scheduling")
    private Scheduling scheduling;


}
