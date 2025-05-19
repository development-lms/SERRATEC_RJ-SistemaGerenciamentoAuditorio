package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.AdditionalHoursRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.HoursApprovalHistory;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.enums.AdditionalHoursRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.enums.ApprovalAction;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.HoursApprovalHistoryRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.AdditionalHoursRequestService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.CompanyHoursQuotaService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.validator.CompanyMembershipValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class AdminHoursRequestService {
    private CompanyMembershipValidator companyMembershipValidator;
    private HoursApprovalHistoryRepository hoursApprovalHistoryRepository;
    private UserValidator userValidator;
    private CompanyHoursQuotaService companyHoursQuotaService;
    private AdditionalHoursRequestService additionalHoursRequestService;

    @Transactional
    public void adminReviewRequest(UUID id, AdditionalHoursRequestDTO additionalHoursRequestDTO){
        AdditionalHoursRequest additionalHoursRequest = additionalHoursRequestService.findById(id);

        companyMembershipValidator.validateAdmin(userValidator.getAuthenticatedUser().getUserId());

        if (additionalHoursRequestDTO.isApproved()) {
//            companyHoursQuotaService.addAdditionalHours(additionalHoursRequestDTO.companyId(), additionalHoursRequest.getRequestedHours());
            companyHoursQuotaService.addAdditionalHours(additionalHoursRequest.getCompanyId(), additionalHoursRequest.getRequestedHours()
            );
            additionalHoursRequest.setStatus(AdditionalHoursRequestStatus.APPROVED);
        } else {
            additionalHoursRequest.setStatus(AdditionalHoursRequestStatus.REJECTED);
        }

        HoursApprovalHistory approvalHistory = new HoursApprovalHistory();

        approvalHistory.setRequestId(additionalHoursRequestDTO.requesterId());
        approvalHistory.setApprovedBy(userValidator.getAuthenticatedUser().getUserId());

        if (additionalHoursRequestDTO.isApproved()) {
            approvalHistory.setAction(ApprovalAction.ADMIN_APPROVE);
        } else {
            approvalHistory.setAction(ApprovalAction.ADMIN_REJECT);
        }
        approvalHistory.setComments(additionalHoursRequestDTO.justification());

        hoursApprovalHistoryRepository.save(approvalHistory);
    }
}
