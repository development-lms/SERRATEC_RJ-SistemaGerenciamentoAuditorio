package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalTime;
import java.util.UUID;

@Data
@Entity(name="sub_venues")
public class SubVenue {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID subVenueId;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "capacity", nullable = false)
    private String capacity;

    @Column(name = "maximum_months", nullable = false)
    private Integer maximumMonths;

    @Column(name = "opening_time")
    private LocalTime openingTime;

    @Column(name = "closing_time")
    private LocalTime closingTime;

    @ManyToOne
    @JoinColumn(name = "venue_id")
    private Venue venue;

    public LocalTime getOpeningTime() {
        return openingTime != null ? openingTime : LocalTime.of(8, 0);
    }

    public LocalTime getClosingTime() {
        return closingTime != null ? closingTime : LocalTime.of(17, 0);
    }
}
