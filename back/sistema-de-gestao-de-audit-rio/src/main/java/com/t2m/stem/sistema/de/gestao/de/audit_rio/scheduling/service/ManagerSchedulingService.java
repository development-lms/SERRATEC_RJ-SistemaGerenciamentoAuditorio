package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.factory.ManagerSchedulingFactory;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.Scheduling;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.validator.ManagerSchedulingValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service.VenueService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class ManagerSchedulingService {
    private UserValidator userValidator;
    private VenueService venueService;
    private ManagerSchedulingValidator managerSchedulingValidator;
    private ManagerSchedulingFactory managerSchedulingFactory;
    private SchedulingRegisterRequestRepository schedulingRegisterRequestRepository;
    private SchedulingRepository schedulingRepository;

    //TODO: Testar.
    public String managerSchedulingRegistrationRequest(SchedulingRegisterRequestDTO requestDTO){
        User currentUser = userValidator.getAuthenticatedUser();
        Venue venue = venueService.findById(requestDTO.venueId());

        managerSchedulingValidator.managerValidateForCreate(requestDTO, venue);

        SchedulingRegisterRequest schedulingRegisterRequest = managerSchedulingFactory.create(requestDTO, currentUser, venue);
        Scheduling scheduling = managerSchedulingFactory.createScheduling(requestDTO, currentUser, venue);

        schedulingRegisterRequestRepository.save(schedulingRegisterRequest);
        schedulingRepository.save(scheduling);

        return "Scheduling registration request";
    }
}
