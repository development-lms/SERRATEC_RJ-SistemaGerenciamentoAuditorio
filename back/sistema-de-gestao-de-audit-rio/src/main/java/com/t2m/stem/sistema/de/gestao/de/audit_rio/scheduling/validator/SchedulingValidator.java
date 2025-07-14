package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.validator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingUpdateDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@AllArgsConstructor
public class SchedulingValidator {
    private SchedulingRegisterRequestRepository schedulingRegisterRequestRepository;
    private UserValidator userValidator;
    private SchedulingUpdateValidator schedulingUpdateValidator;
    private SchedulingCreatorValidator schedulingCreatorValidator;
    private SchedulingDeleteValidator schedulingDeleteValidator;

    public void validateForCreate(SchedulingRegisterRequestDTO schedulingRegisterRequestDTO, Venue venue) {
        schedulingCreatorValidator.validateCompanyIsActive();
        schedulingCreatorValidator.validateStartAt(schedulingRegisterRequestDTO, venue);
        schedulingCreatorValidator.validateEndAt(schedulingRegisterRequestDTO.startAt(), schedulingRegisterRequestDTO.endAt());
        schedulingCreatorValidator.validateDate(schedulingRegisterRequestDTO, venue);
        schedulingCreatorValidator.validateOperatingHours(schedulingRegisterRequestDTO, venue);
        schedulingCreatorValidator.validateCompanyQuota(schedulingRegisterRequestDTO, venue, userValidator.getAuthenticatedUser().getCompany());

        if (schedulingRegisterRequestDTO.subVenueId() != null) {
            schedulingCreatorValidator.validateSubVenueAvailability(schedulingRegisterRequestDTO, venue);
        } else {
            schedulingCreatorValidator.validateVenueAvailability(schedulingRegisterRequestDTO, venue);
        }
    }

    public void validateForUpdate(UUID schedulingId, SchedulingUpdateDTO schedulingUpdateDTO, Venue venue) {
        SchedulingRegisterRequest existingRequest = schedulingRegisterRequestRepository.findById(schedulingId)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));

        schedulingUpdateValidator.validateBeforeApproval(existingRequest);

        if (schedulingUpdateDTO.startAt() != null) {
            schedulingUpdateValidator.validateStartAt(schedulingUpdateDTO, venue);
        }
        if (schedulingUpdateDTO.startAt() != null && schedulingUpdateDTO.endAt() != null) {
            schedulingUpdateValidator.validateEndAt(schedulingUpdateDTO.startAt(), schedulingUpdateDTO.endAt());
        }
        //todo:
        if (schedulingUpdateDTO.startAt() != null || schedulingUpdateDTO.endAt() != null) {
            schedulingUpdateValidator.validateOperatingHours(schedulingUpdateDTO, venue);
        }

        boolean scheduleChanged = false;

        if (schedulingUpdateDTO.startAt() != null && !schedulingUpdateDTO.startAt().equals(existingRequest.getStartAt())) {
            scheduleChanged = true;
        }
        if (schedulingUpdateDTO.endAt() != null && !schedulingUpdateDTO.endAt().equals(existingRequest.getEndAt())) {
            scheduleChanged = true;
        }
        if (scheduleChanged) {
            schedulingUpdateValidator.validateCompanyQuotaForUpdate(schedulingUpdateDTO, existingRequest, venue);
        }

        if (schedulingUpdateDTO.subVenueId() != null) {
            schedulingUpdateValidator.validateSubVenueAvailability(schedulingUpdateDTO, venue);
        } else {
            schedulingUpdateValidator.validateVenueAvailability(schedulingUpdateDTO, venue);
        }
    }

    public void validateForDelete(LocalDateTime startAt, Venue venue) {
        schedulingDeleteValidator.validateCancellationDeadline(startAt,venue );
    }
}
