package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.factory.ManagerSchedulingFactory;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.Scheduling;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.validator.ManagerSchedulingValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service.VenueService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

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
    //TODO: Verificar se todas as validações estão corretas.
    public SchedulingRegisterResponseDTO managerSchedulingRegistrationRequest(SchedulingRegisterRequestDTO requestDTO){
        User currentUser = userValidator.getAuthenticatedUser();
        Venue venue = venueService.findById(requestDTO.venueId());

        managerSchedulingValidator.managerValidateForCreate(requestDTO, venue);

        SchedulingRegisterRequest schedulingRegisterRequest = managerSchedulingFactory.create(requestDTO, currentUser, venue);
        Scheduling scheduling = managerSchedulingFactory.createScheduling(requestDTO, currentUser, venue);

        SchedulingRegisterRequest registerRequest = schedulingRegisterRequestRepository.save(schedulingRegisterRequest);
        schedulingRepository.save(scheduling);

        return SchedulingRegisterResponseDTO.from(registerRequest);
    }

    //TODO: Testar.
    //TODO: Verificar se todas as validações estão corretas (método novo).
    public SchedulingRegisterResponseDTO schedulingUpdate(UUID schedulingId, SchedulingRegisterRequestDTO schedulingRegisterRequestDTO) {
        SchedulingRegisterRequest schedulingRequest = schedulingRegisterRequestRepository.findById(schedulingId)
                .orElseThrow(() -> new NotFoundException("Scheduling not found."));

        Venue venue = venueService.findById(schedulingRegisterRequestDTO.venueId());
        managerSchedulingValidator.managerValidateForUpdate(schedulingRegisterRequestDTO, venue);

        if (schedulingRegisterRequestDTO.name() != null) {
            schedulingRequest.setName(schedulingRegisterRequestDTO.name());
        }
        if (schedulingRegisterRequestDTO.description() != null) {
            schedulingRequest.setDescription(schedulingRegisterRequestDTO.description());
        }
        if (schedulingRegisterRequestDTO.startAt() != null) {
            schedulingRequest.setStartAt(schedulingRegisterRequestDTO.startAt());
        }
        if (schedulingRegisterRequestDTO.endAt() != null) {
            schedulingRequest.setEndAt(schedulingRegisterRequestDTO.endAt());
        }
        if (schedulingRegisterRequestDTO.venueId() != null) {
            schedulingRequest.setVenue(venue);
        }

        schedulingRequest.setUpdateAt(LocalDateTime.now());

        SchedulingRegisterRequest schedulingRegisterRequest = schedulingRegisterRequestRepository.save(schedulingRequest);

        return SchedulingRegisterResponseDTO.from(schedulingRegisterRequest);
    }
}
