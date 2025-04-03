package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.Equipment;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.Venue;
import jakarta.persistence.*;
import lombok.Data;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.Date;
import java.util.Set;
import java.util.UUID;

@Data
@Entity
public class Scheduling {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID SchedulingId;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "description", length = 255)
    private String description;

    @Column(name = "start_at", nullable = false)
    private LocalDateTime startAt;

    @Column(name = "end_at", nullable = false)
    private LocalDateTime endAt;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

//    @ManyToOne
//    @JoinColumn(name = "id_company", nullable = false)
//    private Company company;
//
//    @ManyToOne
//    @JoinColumn(name = "id_venue", nullable = false)
//    private Venue venue;
//
//    @OneToMany(mappedBy = "scheduling", cascade = CascadeType.ALL, orphanRemoval = true)
//    private Set<Equipment> equipments;
}
