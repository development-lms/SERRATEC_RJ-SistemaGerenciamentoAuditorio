package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.AdditionalHoursRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.enums.AdditionalHoursRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.UserRegistrationRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.RequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface AdditionalHoursRequestRepository extends JpaRepository<AdditionalHoursRequest, UUID> {
    List<AdditionalHoursRequest> findByRequesterId(UUID requesterId);
    List<AdditionalHoursRequest> findByCompanyId(UUID companyId);
    Optional<List<AdditionalHoursRequest>> findByStatus(AdditionalHoursRequestStatus status);
}
