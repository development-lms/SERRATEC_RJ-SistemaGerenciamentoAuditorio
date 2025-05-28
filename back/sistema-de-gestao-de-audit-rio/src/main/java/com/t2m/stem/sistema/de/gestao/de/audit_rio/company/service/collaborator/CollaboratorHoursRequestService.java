package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.AdditionalHoursRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.enums.AdditionalHoursRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.AdditionalHoursRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.validator.CompanyMembershipValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@AllArgsConstructor
public class CollaboratorHoursRequestService {
    private CompanyMembershipValidator companyMembershipValidator;
    private AdditionalHoursRequestRepository additionalHoursRequestRepository;
    private UserValidator userValidator;

    //TODO:Retornar DTO
    @Transactional
    public AdditionalHoursRequest collaboratorRequest(AdditionalHoursRequestDTO additionalHoursRequestDTO) {
        companyMembershipValidator.validateCollaboratorCompany(userValidator.getAuthenticatedUser().getUserId(),
                userValidator.getAuthenticatedUser().getCompany().getCompanyId());

        AdditionalHoursRequest additionalHoursRequest = new AdditionalHoursRequest();

        additionalHoursRequest.setCompanyId(userValidator.getAuthenticatedUser().getCompany().getCompanyId());
        additionalHoursRequest.setRequesterId(userValidator.getAuthenticatedUser().getUserId());
        additionalHoursRequest.setRequestedHours(additionalHoursRequestDTO.requestedHours());
        additionalHoursRequest.setJustification(additionalHoursRequestDTO.justification());
        additionalHoursRequest.setStatus(AdditionalHoursRequestStatus.PENDING_MANAGER_REVIEW);
        additionalHoursRequest.setCreatedAt(LocalDateTime.now());

        return additionalHoursRequestRepository.save(additionalHoursRequest);
    }
}
