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
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@AllArgsConstructor
public class AdminHoursRequestService {
    private CompanyMembershipValidator companyMembershipValidator;
    private HoursApprovalHistoryRepository hoursApprovalHistoryRepository;
    private UserValidator userValidator;
    private CompanyHoursQuotaService companyHoursQuotaService;
    private AdditionalHoursRequestService additionalHoursRequestService;
    private AdditionalHoursRequestRepository additionalHoursRequestRepository;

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

    public List<AdditionalHoursResponseDTO> getReviewRequest(){
        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository
                .findByStatus(AdditionalHoursRequestStatus.PENDING_ADMIN_REVIEW)
                .orElseThrow(() -> new NotFoundException("No pending manager review requests found."));

        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }
}
