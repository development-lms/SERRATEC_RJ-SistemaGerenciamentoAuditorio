package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.enums.ConservationStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.Scheduling;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRejectedRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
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

    @Enumerated(EnumType.STRING)
    @Column(name = "conservation_status", nullable = false)
    private ConservationStatus conservationStatus;

    @Column(name = "available", nullable = false)
    private Boolean available;

    @ManyToOne
    @JoinColumn(name = "id_scheduling")
    private Scheduling scheduling;

    @ManyToOne
    @JoinColumn(name = "id_scheduling_register_request")
    private SchedulingRegisterRequest schedulingRegisterRequest;

    @ManyToOne
    @JoinColumn(name = "id_scheduling_rejected_request")
    private SchedulingRejectedRequest schedulingRejectedRequest;
}
