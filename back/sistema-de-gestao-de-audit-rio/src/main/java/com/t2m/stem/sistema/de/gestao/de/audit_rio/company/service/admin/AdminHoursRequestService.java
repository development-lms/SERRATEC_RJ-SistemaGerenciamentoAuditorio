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
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.MonthlyUsageCompanyHoursService;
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
public class AdminHoursRequestService {
    private CompanyMembershipValidator companyMembershipValidator;
    private HoursApprovalHistoryRepository hoursApprovalHistoryRepository;
    private UserValidator userValidator;
    private CompanyHoursQuotaService companyHoursQuotaService;
    private AdditionalHoursRequestService additionalHoursRequestService;
    private AdditionalHoursRequestRepository additionalHoursRequestRepository;
    private MonthlyUsageCompanyHoursService monthlyUsageCompanyHoursService;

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
        User adminUser = userValidator.getAuthenticatedUser();
        companyMembershipValidator.validateAdmin(adminUser.getUserId());

        AdditionalHoursRequest additionalHoursRequest = additionalHoursRequestService
                .findById(additionalHoursRequestDTO.requesterId());

        if (additionalHoursRequestDTO.isApproved()) {
            approveAdditionalHoursRequest(additionalHoursRequest);
        } else {
            rejectAdditionalHoursRequest(additionalHoursRequest);
        }

        createApprovalHistory(additionalHoursRequest, adminUser, additionalHoursRequestDTO);
    }

    private void approveAdditionalHoursRequest(AdditionalHoursRequest request) {
        companyHoursQuotaService.addAdditionalHours(
                request.getCompanyId(),
                request.getRequestedHours()
        );
        request.setStatus(AdditionalHoursRequestStatus.APPROVED);
        request.setApproved(true);
    }

    private void rejectAdditionalHoursRequest(AdditionalHoursRequest request) {
        request.setStatus(AdditionalHoursRequestStatus.REJECTED);
    }

    private void createApprovalHistory(AdditionalHoursRequest request, User adminUser,
                                       AdditionalHoursRequestDTO dto) {
        HoursApprovalHistory approvalHistory = new HoursApprovalHistory();
        approvalHistory.setRequestId(request.getRequesterId());
        approvalHistory.setApprovedBy(adminUser.getUserId());
        approvalHistory.setActionDate(LocalDateTime.now());
        approvalHistory.setComments(dto.comments());

        if (dto.isApproved()) {
            approvalHistory.setAction(ApprovalAction.ADMIN_APPROVE);
        } else {
            approvalHistory.setAction(ApprovalAction.ADMIN_REJECT);
        }

        hoursApprovalHistoryRepository.save(approvalHistory);
    }
}