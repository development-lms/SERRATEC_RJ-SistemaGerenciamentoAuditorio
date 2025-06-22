package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.AdditionalHoursRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.AdditionalHoursResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.enums.AdditionalHoursRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.AdditionalHoursRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.UserRegistrationRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserRegistrationResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.RequestStatus;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
@Service
@AllArgsConstructor
public class AdditionalHoursRequestService {
    private AdditionalHoursRequestRepository additionalHoursRequestRepository;

    public AdditionalHoursRequest findById(UUID additionalHoursRequestId) {
        return additionalHoursRequestRepository.findById(additionalHoursRequestId)
                .orElseThrow(() -> new NotFoundException("Additional Hours Request not found"));
    }

    public Page<AdditionalHoursResponseDTO> getAllAdditionalHoursRequest(Pageable pageable) {
        return additionalHoursRequestRepository.findAll(pageable)
                .map(AdditionalHoursResponseDTO::from);
    }

    public List<AdditionalHoursResponseDTO> getAdditionalRequestByStatus(AdditionalHoursRequestStatus status){
        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository.findByStatus(status)
                .orElseThrow(() -> new NotFoundException("No Additional Hours Requests found with the specified status."));

        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }

    public AdditionalHoursResponseDTO getAdditionalHoursRequestById(UUID additionalHoursRequestId) {
        return additionalHoursRequestRepository.findById(additionalHoursRequestId)
                .map(AdditionalHoursResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Additional Hours Request not found"));
    }

    public List<AdditionalHoursResponseDTO> getAllAdditionalHoursRequestsByUserId(UUID userId) {
        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository.findByRequesterId(userId);
         if (additionalHoursRequests.isEmpty()) {
            throw new NotFoundException("No Additional Hours Requests found for this user");
         }
         return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }

    public List<AdditionalHoursResponseDTO> getAllAdditionalHoursRequestsByCompanyId(UUID companyId) {
        List<AdditionalHoursRequest> additionalHoursRequests = additionalHoursRequestRepository.findByCompanyId(companyId);
        if (additionalHoursRequests.isEmpty()) {
            throw new NotFoundException("No Additional Hours Requests found for this company");
        }
        return additionalHoursRequests.stream()
                .map(AdditionalHoursResponseDTO::from)
                .toList();
    }
}
