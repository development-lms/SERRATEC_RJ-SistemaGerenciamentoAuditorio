package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.CompanyHoursQuota;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CompanyHoursQuotaRepository extends JpaRepository<CompanyHoursQuota, UUID> {
    @Query("SELECT c FROM CompanyHoursQuota c WHERE c.company.companyId = :companyId")
    Optional<CompanyHoursQuota> findByCompanyId(@Param("companyId") UUID companyId);

    Optional<CompanyHoursQuota> findByCompanyHoursQuotaIdAndCompany(UUID companyHoursQuotaId,
                                                                      Company companyQuotaId);

    @Query("""
        SELECT q
        FROM CompanyHoursQuota q
        JOIN FETCH q.company
    """)
    List<CompanyHoursQuota> findAllWithCompany();

    Optional<CompanyHoursQuota> findByCompany_CompanyId(UUID companyId);
}