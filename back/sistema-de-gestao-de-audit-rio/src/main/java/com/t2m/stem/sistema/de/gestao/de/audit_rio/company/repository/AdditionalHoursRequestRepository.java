package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.AdditionalHoursRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface AdditionalHoursRequestRepository extends JpaRepository<AdditionalHoursRequest, UUID> {
    List<AdditionalHoursRequest> findByRequesterId(UUID requesterId);
    List<AdditionalHoursRequest> findByCompanyId(UUID companyId);
}
