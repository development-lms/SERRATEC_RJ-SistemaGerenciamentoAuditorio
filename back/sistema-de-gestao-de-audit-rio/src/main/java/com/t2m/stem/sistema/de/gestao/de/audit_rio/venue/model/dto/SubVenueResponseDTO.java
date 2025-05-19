package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.dto;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.SubVenue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;

import java.time.LocalTime;

public record SubVenueResponseDTO(
        String name,
        String capacity,
        Venue venue,
        Integer maximumMonths,
        LocalTime openingTime,
        LocalTime closingTime
) {
    public static SubVenueResponseDTO from(SubVenue subVenue) {
        return new SubVenueResponseDTO(
                subVenue.getName(),
                subVenue.getCapacity(),
                subVenue.getVenue(),
                subVenue.getMaximumMonths(),
                subVenue.getOpeningTime(),
                subVenue.getClosingTime()
        );
    }
}
