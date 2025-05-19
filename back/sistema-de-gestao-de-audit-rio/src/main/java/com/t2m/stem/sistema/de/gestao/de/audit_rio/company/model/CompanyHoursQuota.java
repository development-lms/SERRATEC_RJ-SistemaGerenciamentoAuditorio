package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Entity
public class CompanyHoursQuota {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID companyHoursQuotaId;
    private int monthlyLimitHours = 20;
    private int consumedHours;
    private int additionalHoursApproved;
    private LocalDateTime updatedAt;

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;
}
