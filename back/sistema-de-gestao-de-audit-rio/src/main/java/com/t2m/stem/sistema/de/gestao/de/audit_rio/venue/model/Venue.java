package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility.Accessibility;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.subVenue.SubVenue;
import jakarta.persistence.*;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Data
@Entity(name="venues")
public class Venue {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID venueId;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "capacity", nullable = false)
    private String capacity;

    @Column(name = "size", nullable = false)
    private String size;

    @Column(name = "image", nullable = false)
    private String image;

    @Column(name = "parking", nullable = false)
    private Boolean parking;

    @Column(name = "divisible", nullable = false)
    private boolean divisible = false;

    @ManyToOne
    @JoinColumn(name = "accessibility_id")
    private Accessibility accessibility;

    @Enumerated(EnumType.STRING)
    @Column(name = "venue_type", nullable = true)
    private VenueType venueType;

    @OneToMany(mappedBy = "venue", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<SubVenue> subVenues = new ArrayList<>();

    public void addSubVenue(SubVenue subVenue) {
        subVenues.add(subVenue);
        subVenue.setVenue(this);
    }
}
