package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling;

import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;
import java.util.Date;

public record SchedulingDTO(
        @NotNull(message = "Name cannot be null.")
        String name,

        @NotNull(message = "Description cannot be null.")
        String description,

        @NotNull(message = "Start at cannot be null.")
        LocalDateTime startAt,

        @NotNull(message = "End at cannot be null.")
        Date endAt,

        @NotNull(message = "Create at cannot be null.")
        LocalDateTime createdAt

        //    private Company company;

        //    private Venue venue;

        //    private Set<Equipment> equipments;

) {
}
