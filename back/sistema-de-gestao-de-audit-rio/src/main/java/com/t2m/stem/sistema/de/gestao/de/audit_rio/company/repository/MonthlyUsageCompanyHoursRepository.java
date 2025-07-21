package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.MonthlyUsageCompanyHours;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.enums.VenueType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.YearMonth;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface MonthlyUsageCompanyHoursRepository extends JpaRepository<MonthlyUsageCompanyHours, UUID> {
    Optional<MonthlyUsageCompanyHours> findByCompany_CompanyIdAndUsageMonth(UUID companyId, YearMonth month);
    Optional<MonthlyUsageCompanyHours> findByCompany_CompanyIdAndUsageMonthAndVenueType(UUID companyId,
                                                                                        YearMonth yearMonth,
                                                                                        VenueType venueType);

    @Query("SELECT SUM(much.usedHours) " +
            "FROM MonthlyUsageCompanyHours much " +
            "WHERE much.company.companyId = :companyId " +
            "AND much.usageMonth = :usageMonth")
    Double getTotalUsedHoursInMonth(@Param("companyId") UUID companyId, @Param("usageMonth") YearMonth usageMonth);

}