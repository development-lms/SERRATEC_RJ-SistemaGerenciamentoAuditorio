package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import lombok.Data;

import java.util.UUID;

@Data
@Entity(name="venue")
public class Venue {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID venue;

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

    @Column(name = "accessibility", nullable = false)
    private  String accessibility;
}
