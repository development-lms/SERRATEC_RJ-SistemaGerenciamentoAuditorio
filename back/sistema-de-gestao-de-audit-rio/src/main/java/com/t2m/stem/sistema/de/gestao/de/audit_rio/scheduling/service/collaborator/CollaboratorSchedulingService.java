package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.CompanyHoursQuotaService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.factory.SchedulingFactory;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.Scheduling;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingUpdateDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.enums.SchedulingRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.validator.SchedulingPermissionValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.validator.SchedulingValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service.VenueService;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

@Service
@AllArgsConstructor
public class CollaboratorSchedulingService {
    private SchedulingRepository schedulingRepository;
    private SchedulingRegisterRequestRepository schedulingRegisterRequestRepository;
    private VenueService venueService;
    private SchedulingValidator schedulingValidator;
    private SchedulingFactory schedulingFactory;
    private UserValidator userValidator;
    private CompanyHoursQuotaService companyHoursQuotaService;
    private SchedulingPermissionValidator schedulingPermissionValidator;

    public Page<SchedulingResponseDTO> getAllScheduling(Pageable pageable) {
        User currentUser = userValidator.getAuthenticatedUser();
        Company company = currentUser.getCompany();

        userValidator.validateCollaborator(currentUser.getUserId());

        return schedulingRepository.findByCreatedByAndCompanyCompanyId(currentUser.getUserId(),
                        company.getCompanyId(),pageable)
                .map(SchedulingResponseDTO::from);
    }

    public SchedulingResponseDTO getSchedulingById(UUID schedulingId) {
        User currentUser = userValidator.getAuthenticatedUser();
        Company company = currentUser.getCompany();

        userValidator.validateCollaborator(currentUser.getUserId());

        return schedulingRepository
                .findByCreatedByAndSchedulingIdAndCompany(currentUser.getUserId(), schedulingId, company)
                .map(SchedulingResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));
    }

    public List<SchedulingRegisterResponseDTO> getSchedulingByStatus(SchedulingRequestStatus status) {
        User currentUser = userValidator.getAuthenticatedUser();
        Company company = currentUser.getCompany();

        userValidator.validateCollaborator(currentUser.getUserId());

        List<SchedulingRegisterRequest> schedulingRegisterRequests = schedulingRegisterRequestRepository
                .findByStatusAndCompanyAndCreatedBy(status, company, currentUser.getUserId());

        return schedulingRegisterRequests.stream()
                .map(SchedulingRegisterResponseDTO::from)
                .toList();
    }

    @Transactional
    public SchedulingRegisterResponseDTO schedulingRegistrationRequest(SchedulingRegisterRequestDTO requestDTO) {
        User currentUser = userValidator.getAuthenticatedUser();
        Venue venue = venueService.findById(requestDTO.venueId());

        userValidator.validateCollaborator(currentUser.getUserId());

        schedulingValidator.validateForCreate(requestDTO, venue);

        SchedulingRegisterRequest scheduling = schedulingFactory.create(requestDTO, currentUser, venue);
        SchedulingRegisterRequest schedulingRegisterRequest = schedulingRegisterRequestRepository.save(scheduling);

        return SchedulingRegisterResponseDTO.from(schedulingRegisterRequest);
    }

    @Transactional
    public SchedulingRegisterResponseDTO schedulingUpdateRequest(UUID schedulingId,
                                                                 SchedulingUpdateDTO schedulingUpdateDTO) {
        SchedulingRegisterRequest schedulingRequest = schedulingRegisterRequestRepository.findById(schedulingId)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));

        schedulingPermissionValidator.ValidateAccessToSchedulingUpdates(schedulingRequest);

        Venue venue;
        if (schedulingUpdateDTO.venueId() != null) {
            venue = venueService.findById(schedulingUpdateDTO.venueId());
        }else {
            venue = schedulingRequest.getVenue();
        }
        schedulingValidator.validateForUpdate(schedulingId, schedulingUpdateDTO, venue);

        if (schedulingUpdateDTO.name() != null) {
            schedulingRequest.setName(schedulingUpdateDTO.name());
        }
        if (schedulingUpdateDTO.description() != null) {
            schedulingRequest.setDescription(schedulingUpdateDTO.description());
        }
        if (schedulingUpdateDTO.startAt() != null) {
            schedulingRequest.setStartAt(schedulingUpdateDTO.startAt());
        }
        if (schedulingUpdateDTO.endAt() != null) {
            schedulingRequest.setEndAt(schedulingUpdateDTO.endAt());
        }
        if (schedulingUpdateDTO.venueId() != null) {
            schedulingRequest.setVenue(venue);
        }

        schedulingRequest.setUpdateAt(LocalDateTime.now());

        SchedulingRegisterRequest schedulingRegisterRequest = schedulingRegisterRequestRepository.save(schedulingRequest);

        return SchedulingRegisterResponseDTO.from(schedulingRegisterRequest);
    }

    @Transactional
    public void schedulingDeleteRequest (UUID schedulingId){
        Scheduling scheduling = findBySchedulingId(schedulingId);

        schedulingPermissionValidator.validateAccessToSchedulingDelete(scheduling);

        SchedulingRegisterRequest schedulingRegisterRequest = scheduling.getRegisterRequest();
        Venue venue = scheduling.getVenue();
        Company company = scheduling.getCompany();

        schedulingValidator.validateForDelete(scheduling.getStartAt(), venue);

        int durationHours = (int) ChronoUnit.HOURS.between(scheduling.getStartAt(), scheduling.getEndAt());
        companyHoursQuotaService.releaseHours(company, durationHours);

        schedulingRegisterRequest.setScheduling(null);
        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.CANCELLED);
        schedulingRegisterRequestRepository.save(schedulingRegisterRequest);

        schedulingRepository.delete(scheduling);
    }

    private Scheduling findBySchedulingId(UUID schedulingId) {
        return schedulingRepository.findById(schedulingId)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));
    }
}