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
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@AllArgsConstructor
public class ManagerHoursRequestService {
    private CompanyMembershipValidator companyMembershipValidator;
    private AdditionalHoursRequestRepository additionalHoursRequestRepository;
    private HoursApprovalHistoryRepository hoursApprovalHistoryRepository;
    private UserValidator userValidator;
    private AdditionalHoursRequestService additionalHoursRequestService;

    public Page<AdditionalHoursResponseDTO> getAllAdditionalHoursRequest(Pageable pageable) {
        userValidator.validateManagerAccess();

        User currentUser = userValidator.getAuthenticatedUser();
        UUID companyId = currentUser.getCompany().getCompanyId();

        return additionalHoursRequestRepository.findByCompanyId(companyId, pageable)
                .map(AdditionalHoursResponseDTO::from);
    }

    public List<AdditionalHoursResponseDTO> getAdditionalRequestByStatus(AdditionalHoursRequestStatus status){
        userValidator.validateManagerAccess();

        User currentUser = userValidator.getAuthenticatedUser();
        UUID companyId = currentUser.getCompany().getCompanyId();

        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository
                .findByStatusAndCompanyId(status, companyId);

        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }

    public AdditionalHoursResponseDTO getAdditionalHoursRequestById(UUID additionalHoursRequestId) {
        userValidator.validateManagerAccess();

        User currentUser = userValidator.getAuthenticatedUser();
        UUID companyId = currentUser.getCompany().getCompanyId();

        return additionalHoursRequestRepository.findByAdditionalHoursRequestIdAndCompanyId(additionalHoursRequestId,
                        companyId)
                .map(AdditionalHoursResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Additional Hours Request not found"));
    }

    public List<AdditionalHoursResponseDTO> getAllAdditionalHoursRequestsByUserId(UUID userId) {
        userValidator.validateManagerAccess();

        User currentUser = userValidator.getAuthenticatedUser();
        UUID companyId = currentUser.getCompany().getCompanyId();

        companyMembershipValidator.validateUserCompany(userId, companyId);

        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository
                .findByRequesterIdAndCompanyId(userId, companyId);

        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }

    public List<AdditionalHoursResponseDTO> getReviewRequest(){
        userValidator.validateManagerAccess();

        User currentUser = userValidator.getAuthenticatedUser();
        UUID companyId = currentUser.getCompany().getCompanyId();

        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository
                .findByStatusAndCompanyId(AdditionalHoursRequestStatus.PENDING_MANAGER_REVIEW, companyId);

        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }

    @Transactional
    public AdditionalHoursResponseDTO managerDirectRequest(AdditionalHoursRequestDTO additionalHoursRequestDTO) {
        companyMembershipValidator.validateManagerCompany(userValidator.getAuthenticatedUser().getUserId(),
                userValidator.getAuthenticatedUser().getCompany().getCompanyId());

        AdditionalHoursRequest additionalHoursRequest = new AdditionalHoursRequest();

        additionalHoursRequest.setCompanyId(userValidator.getAuthenticatedUser().getCompany().getCompanyId());
        additionalHoursRequest.setRequesterId(userValidator.getAuthenticatedUser().getUserId());
        additionalHoursRequest.setRequestedHours(additionalHoursRequestDTO.requestedHours());
        additionalHoursRequest.setJustification(additionalHoursRequestDTO.justification());
        additionalHoursRequest.setStatus(AdditionalHoursRequestStatus.PENDING_ADMIN_REVIEW);

        HoursApprovalHistory approvalHistory = new HoursApprovalHistory();

        approvalHistory.setRequestId(additionalHoursRequest.getRequesterId());
        approvalHistory.setCompanyId(userValidator.getAuthenticatedUser().getCompany().getCompanyId());
        approvalHistory.setActionDate(LocalDateTime.now());
        approvalHistory.setComments(additionalHoursRequestDTO.comments());
        approvalHistory.setAction(ApprovalAction.REQUESTED);

        hoursApprovalHistoryRepository.save(approvalHistory);
        AdditionalHoursRequest created = additionalHoursRequestRepository.save(additionalHoursRequest);

        return AdditionalHoursResponseDTO.from(created);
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
}
