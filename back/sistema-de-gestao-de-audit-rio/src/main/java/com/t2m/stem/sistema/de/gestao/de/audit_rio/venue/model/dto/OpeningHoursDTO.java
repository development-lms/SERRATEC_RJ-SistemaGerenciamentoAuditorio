package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.dto;

import java.time.DayOfWeek;
import java.time.LocalTime;

public record OpeningHoursDTO(
        DayOfWeek dayOfWeek,
        LocalTime openingTime,
        LocalTime closingTime
) {
}
