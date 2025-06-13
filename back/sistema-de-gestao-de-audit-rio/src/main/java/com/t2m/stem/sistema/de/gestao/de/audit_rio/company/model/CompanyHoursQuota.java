package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.enums.VenueType;
import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.UUID;

@Data
@Entity
public class CompanyHoursQuota {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID companyHoursQuotaId;
    private int monthlyLimitHours = 20;
    private int maxMonthlyHoursAuditorium = 12;
    private int maxMonthlyHoursMeetingRoom = 12;
    private int maxMonthlyHoursCoworking = 12;
    private int consumedHours;
    private int additionalHoursApproved;
    private LocalDateTime updatedAt;
//    private YearMonth month;

//    @Enumerated(EnumType.STRING)
//    private VenueType venueType;

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;
}
