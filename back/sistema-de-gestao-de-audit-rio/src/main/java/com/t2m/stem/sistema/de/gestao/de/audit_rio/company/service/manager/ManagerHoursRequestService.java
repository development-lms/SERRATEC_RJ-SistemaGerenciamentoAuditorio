package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.AdditionalHoursRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.HoursApprovalHistory;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.enums.AdditionalHoursRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.enums.ApprovalAction;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.AdditionalHoursRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.HoursApprovalHistoryRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.AdditionalHoursRequestService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.validator.CompanyMembershipValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@AllArgsConstructor
public class ManagerHoursRequestService {
    private CompanyMembershipValidator companyMembershipValidator;
    private AdditionalHoursRequestRepository additionalHoursRequestRepository;
    private HoursApprovalHistoryRepository hoursApprovalHistoryRepository;
    private UserValidator userValidator;
    private AdditionalHoursRequestService additionalHoursRequestService;

    //TODO:Retornar DTO
    @Transactional
    public AdditionalHoursRequest managerDirectRequest(AdditionalHoursRequestDTO additionalHoursRequestDTO) {
        companyMembershipValidator.validateManagerCompany(userValidator.getAuthenticatedUser().getUserId(),
                userValidator.getAuthenticatedUser().getCompany().getCompanyId());

        AdditionalHoursRequest additionalHoursRequest = new AdditionalHoursRequest();

        additionalHoursRequest.setCompanyId(userValidator.getAuthenticatedUser().getCompany().getCompanyId());
        additionalHoursRequest.setRequesterId(userValidator.getAuthenticatedUser().getUserId());
        additionalHoursRequest.setRequestedHours(additionalHoursRequestDTO.requestedHours());
        additionalHoursRequest.setJustification(additionalHoursRequestDTO.justification());
        additionalHoursRequest.setStatus(AdditionalHoursRequestStatus.PENDING_ADMIN_REVIEW);

        HoursApprovalHistory approvalHistory = new HoursApprovalHistory();

        approvalHistory.setRequestId(userValidator.getAuthenticatedUser().getUserId());
        approvalHistory.setCompanyId(userValidator.getAuthenticatedUser().getCompany().getCompanyId());
        approvalHistory.setActionDate(LocalDateTime.now());
        approvalHistory.setComments(additionalHoursRequestDTO.comments());
        approvalHistory.setAction(ApprovalAction.REQUESTED);

        hoursApprovalHistoryRepository.save(approvalHistory);

        return additionalHoursRequestRepository.save(additionalHoursRequest);
    }

    @Transactional
    public void managerReviewRequest(AdditionalHoursRequestDTO additionalHoursRequestDTO){
        AdditionalHoursRequest additionalHoursRequest = additionalHoursRequestService.findById(additionalHoursRequestDTO.requesterId());

        companyMembershipValidator.validateManagerCompany(userValidator.getAuthenticatedUser().getUserId(),
                userValidator.getAuthenticatedUser().getCompany().getCompanyId());

        if (additionalHoursRequestDTO.isApproved()) {
            additionalHoursRequest.setStatus(AdditionalHoursRequestStatus.PENDING_ADMIN_REVIEW);
        }
        else {
            additionalHoursRequest.setStatus(AdditionalHoursRequestStatus.REJECTED);
        }

        HoursApprovalHistory approvalHistory = new HoursApprovalHistory();

        approvalHistory.setRequestId(additionalHoursRequestDTO.requesterId());
        approvalHistory.setApprovedBy(userValidator.getAuthenticatedUser().getUserId());
        approvalHistory.setCompanyId(userValidator.getAuthenticatedUser().getCompany().getCompanyId());
        approvalHistory.setActionDate(LocalDateTime.now());
        approvalHistory.setComments(additionalHoursRequestDTO.comments());

        if (additionalHoursRequestDTO.isApproved()) {
            approvalHistory.setAction(ApprovalAction.MANAGER_APPROVE);
        } else {
            approvalHistory.setAction(ApprovalAction.MANAGER_REJECT);
        }
        approvalHistory.setComments(additionalHoursRequestDTO.justification());

        hoursApprovalHistoryRepository.save(approvalHistory);
    }

    public List<AdditionalHoursResponseDTO> getReviewRequest(){
        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository
                .findByStatus(AdditionalHoursRequestStatus.PENDING_MANAGER_REVIEW)
                .orElseThrow(() -> new NotFoundException("No pending manager review requests found."));

        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }
}
