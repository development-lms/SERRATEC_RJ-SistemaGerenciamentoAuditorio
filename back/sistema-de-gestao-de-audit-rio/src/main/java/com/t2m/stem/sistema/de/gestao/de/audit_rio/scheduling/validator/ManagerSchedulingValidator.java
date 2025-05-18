package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.validator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@AllArgsConstructor
public class ManagerSchedulingValidator{
    private SchedulingValidator schedulingValidator;
    private UserValidator userValidator;


    public void managerValidateForCreate(SchedulingRegisterRequestDTO schedulingRegisterRequestDTO, Venue venue){
        validateStartAt(schedulingRegisterRequestDTO.startAt());
        schedulingValidator.validateEndAt(schedulingRegisterRequestDTO.startAt(), schedulingRegisterRequestDTO.endAt());

        if (schedulingRegisterRequestDTO.subVenueId() != null) {
            schedulingValidator.validateSubVenueAvailability(schedulingRegisterRequestDTO, venue);
        } else {
            schedulingValidator.validateVenueAvailability(schedulingRegisterRequestDTO, venue);
        }

        User currentUser = userValidator.getAuthenticatedUser();
        schedulingValidator.validateCompanyQuota(schedulingRegisterRequestDTO, venue, currentUser.getCompany());
    }

    public void managerValidateForUpdate(SchedulingRegisterRequestDTO schedulingRegisterRequestDTO, Venue venue){
        validateStartAt(schedulingRegisterRequestDTO.startAt());
        schedulingValidator.validateEndAt(schedulingRegisterRequestDTO.startAt(), schedulingRegisterRequestDTO.endAt());
//        schedulingValidator.validateOperatingHours(schedulingRegisterRequestDTO, venue);

        if (schedulingRegisterRequestDTO.subVenueId() != null) {
            schedulingValidator.validateSubVenueAvailability(schedulingRegisterRequestDTO, venue);
        } else {
            schedulingValidator.validateVenueAvailability(schedulingRegisterRequestDTO, venue);
        }
    }

    private void validateStartAt(LocalDateTime date){
        if (date.isBefore(LocalDateTime.now())){
            throw new IllegalArgumentException("Date must be in the future");
        }
    }
}
