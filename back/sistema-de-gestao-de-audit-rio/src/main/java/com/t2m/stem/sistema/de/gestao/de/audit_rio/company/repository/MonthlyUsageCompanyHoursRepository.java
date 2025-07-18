package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.MonthlyUsageCompanyHours;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.enums.VenueType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface MonthlyUsageCompanyHoursRepository extends JpaRepository<MonthlyUsageCompanyHours, UUID> {
    Optional<MonthlyUsageCompanyHours> findByCompanyIdAndYearAndMonth(UUID companyId, int year, int month);
    Optional<MonthlyUsageCompanyHours> findByCompanyIdAndYearAndMonthAndVenueType(UUID companyId, int year, int month,
                                                                                  VenueType venueType);
}