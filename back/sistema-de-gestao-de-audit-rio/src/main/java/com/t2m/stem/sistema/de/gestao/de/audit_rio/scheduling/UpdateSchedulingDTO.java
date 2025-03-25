package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.Date;

@Data
public class UpdateSchedulingDTO {
    @NotNull(message = "Name cannot be null.")
    private String name;

    @NotNull(message = "Description cannot be null.")
    private String description;

    @NotNull(message = "Start at cannot be null.")
    private LocalDateTime startAt;

    @NotNull(message = "End at cannot be null.")
    private LocalDateTime endAt;

//    private Company company;

//    private Venue venue;

//    private Set<Equipment> equipments;
}
