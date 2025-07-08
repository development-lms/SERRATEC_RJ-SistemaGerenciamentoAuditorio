package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.AdditionalHoursRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.HoursApprovalHistory;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.enums.AdditionalHoursRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.enums.ApprovalAction;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.AdditionalHoursRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.HoursApprovalHistoryRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.AdditionalHoursRequestService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.CompanyHoursQuotaService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.validator.CompanyMembershipValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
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
public class AdminHoursRequestService {
    private CompanyMembershipValidator companyMembershipValidator;
    private HoursApprovalHistoryRepository hoursApprovalHistoryRepository;
    private UserValidator userValidator;
    private CompanyHoursQuotaService companyHoursQuotaService;
    private AdditionalHoursRequestService additionalHoursRequestService;
    private AdditionalHoursRequestRepository additionalHoursRequestRepository;

    public Page<AdditionalHoursResponseDTO> getAllAdditionalHoursRequest(Pageable pageable) {
        userValidator.validateAdminAccess();

        return additionalHoursRequestRepository.findAll(pageable)
                .map(AdditionalHoursResponseDTO::from);
    }

    public List<AdditionalHoursResponseDTO> getAdditionalRequestByStatus(AdditionalHoursRequestStatus status){
        userValidator.validateAdminAccess();

        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository.findByStatus(status);

        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }

    public AdditionalHoursResponseDTO getAdditionalHoursRequestById(UUID additionalHoursRequestId) {
        userValidator.validateAdminAccess();

        return additionalHoursRequestRepository.findById(additionalHoursRequestId)
                .map(AdditionalHoursResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Additional Hours Request not found"));
    }

    public List<AdditionalHoursResponseDTO> getAllAdditionalHoursRequestsByUserId(UUID userId) {
        userValidator.validateAdminAccess();

        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository.findByRequesterId(userId);

        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }

    public List<AdditionalHoursResponseDTO> getAllAdditionalHoursRequestsByCompanyId(UUID companyId) {
        userValidator.validateAdminAccess();

        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository.findByCompanyId(companyId);

        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }

    public List<AdditionalHoursResponseDTO> getReviewRequest(){
        userValidator.validateAdminAccess();

        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository
                .findByStatus(AdditionalHoursRequestStatus.PENDING_ADMIN_REVIEW);

        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }

    @Transactional
    public void adminReviewRequest(AdditionalHoursRequestDTO additionalHoursRequestDTO){
        AdditionalHoursRequest additionalHoursRequest = additionalHoursRequestService.findById(additionalHoursRequestDTO.requesterId());

        companyMembershipValidator.validateAdmin(userValidator.getAuthenticatedUser().getUserId());

        if (additionalHoursRequestDTO.isApproved()) {
            companyHoursQuotaService.addAdditionalHours(additionalHoursRequest.getCompanyId(), additionalHoursRequest.getRequestedHours());
            additionalHoursRequest.setStatus(AdditionalHoursRequestStatus.APPROVED);
            additionalHoursRequest.setApproved(true);
        } else {
            additionalHoursRequest.setStatus(AdditionalHoursRequestStatus.REJECTED);
        }

        HoursApprovalHistory approvalHistory = new HoursApprovalHistory();

        approvalHistory.setRequestId(additionalHoursRequest.getRequesterId());
        approvalHistory.setApprovedBy(userValidator.getAuthenticatedUser().getUserId());
        approvalHistory.setActionDate(LocalDateTime.now());
        approvalHistory.setComments(additionalHoursRequestDTO.comments());

        if (additionalHoursRequestDTO.isApproved()) {
            approvalHistory.setAction(ApprovalAction.ADMIN_APPROVE);
        } else {
            approvalHistory.setAction(ApprovalAction.ADMIN_REJECT);
        }
        approvalHistory.setComments(additionalHoursRequestDTO.justification());

        hoursApprovalHistoryRepository.save(approvalHistory);
    }
}
