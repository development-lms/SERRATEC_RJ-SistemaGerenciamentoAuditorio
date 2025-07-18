package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.enums.VenueType;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Entity
public class MonthlyUsageCompanyHours {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID monthlyUsageCompanyHoursId;
    private UUID companyId;
    private int year;
    private int month;
    private double usedHours;

    @Enumerated(EnumType.STRING)
    private VenueType venueType;

    private LocalDateTime updatedAt;
}