package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.factory.SchedulingFactory;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.validator.SchedulingValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.Scheduling;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.enums.SchedulingRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.repository.VenueRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service.VenueService;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class SchedulingService {
    private SchedulingRepository schedulingRepository;
    private SchedulingRegisterRequestRepository schedulingRegisterRequestRepository;
    private VenueRepository venueRepository;
    private UserRepository userRepository;
    private VenueService venueService;
    private SchedulingValidator schedulingValidator;
    private SchedulingFactory schedulingFactory;
    private UserValidator userValidator;


    //TODO: Criar filtro.
    public List<Scheduling> getAllScheduling(){
        return schedulingRepository.findAll();
    }

    //TODO: TESTAR
    // Criar lista de Scheduling PENDING, APPROVED, REJECTED, CANCELLED
    public Optional<List<SchedulingRegisterRequest>> getSchedulingByStatus(SchedulingRequestStatus status){
        return Optional.ofNullable(schedulingRegisterRequestRepository.findByStatus(status).orElseThrow(() ->
                new NotFoundException("Scheduling not found")));
    }
    //TODO: Trocar da entidade para dto
    public Optional<Scheduling> getSchedulingById(UUID schedulingId){
        return Optional.ofNullable(schedulingRepository.findById(schedulingId).orElseThrow(() ->
                new NotFoundException("Scheduling not found")));
    }

    public Scheduling findBySchedulingId(UUID schedulingId) {
        return schedulingRepository.findById(schedulingId)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));
    }

    public SchedulingRegisterRequest findBySchedulingRequestId(UUID schedulingId) {
        return schedulingRegisterRequestRepository.findById(schedulingId)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));
    }

    //Collaborator
    //TODO:Testar
//    public String schedulingRegistrationRequestt(SchedulingRegisterRequestDTO schedulingRegisterRequestDTO){
//        SchedulingRegisterRequest schedulingRegisterRequest = new SchedulingRegisterRequest();
//
//        //Pega o usuário logado.
//        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
//        String currentUsername = authentication.getName();
//
//        User currentUser = userRepository.findByUsername(currentUsername)
//                .orElseThrow(() -> new RuntimeException("Logged in user not found"));
//
//
//        validateStartAt(schedulingRegisterRequestDTO.startAt());
//        validateEndAt(schedulingRegisterRequestDTO.startAt(), schedulingRegisterRequestDTO.endAt());
//
//        //Válida se o local existe.
//        Venue venue = venueRepository.findById(schedulingRegisterRequestDTO.venueId()).orElseThrow(() ->
//                new NotFoundException("Venue not found"));
//
//        //Válida se existe outro agendamento para o mesmo local.
//        //TODO: Testar para ver se isso está funcionando.
//        Optional<SchedulingRegisterRequest> isAvailable = schedulingRegisterRequestRepository.findExactMatchIfNotRejectedOrCancelled(
//                schedulingRegisterRequestDTO.startAt(),
//                schedulingRegisterRequestDTO.endAt(),
//                venue
//        );
//
//        if (isAvailable.isPresent()) {
//            throw new IllegalArgumentException("Scheduling already registered for this date.");
//        }
//        schedulingRegisterRequest.setName(schedulingRegisterRequestDTO.name());
//        schedulingRegisterRequest.setDescription(schedulingRegisterRequestDTO.description());
//        schedulingRegisterRequest.setStartAt(schedulingRegisterRequestDTO.startAt());
//        schedulingRegisterRequest.setEndAt(schedulingRegisterRequestDTO.endAt());
//        schedulingRegisterRequest.setCreatedAt(LocalDateTime.now());
//        schedulingRegisterRequest.setCompany(currentUser.getCompany());//TODO: Testar.
//        schedulingRegisterRequest.setVenue(venue);
//        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.PENDING);
//
//        schedulingRegisterRequestRepository.save(schedulingRegisterRequest);
//
//        return "Scheduling registration request created successfully";
//    }


    //TODO: Testar.
    public String schedulingRegistrationRequest(SchedulingRegisterRequestDTO requestDTO) {
        User currentUser = userValidator.getAuthenticatedUser();
        Venue venue = venueService.findById(requestDTO.venueId());

        schedulingValidator.validateForCreate(requestDTO, venue);

        SchedulingRegisterRequest scheduling = schedulingFactory.create(requestDTO, currentUser, venue);
        schedulingRegisterRequestRepository.save(scheduling);

        return "Scheduling registration request created successfully";
    }

    //TODO: Modificar.
//    @Transactional
//    public Optional<Scheduling> schedulingUpdateRequest(UUID schedulingId, SchedulingRegisterRequestDTO schedulingRegisterRequestDTO){
//        Scheduling scheduling = schedulingRepository.findById(schedulingId).orElseThrow(() ->
//                new NotFoundException("Scheduling not found"));
//
//        validateBeforeApproval(schedulingRegisterRequestDTO);
//        validateStartAt(schedulingRegisterRequestDTO.startAt());
//        validateEndAt(schedulingRegisterRequestDTO.startAt(), schedulingRegisterRequestDTO.endAt());
//
//        //Válida se o local existe.
//        Venue venue = venueRepository.findById(schedulingRegisterRequestDTO.venueId()).orElseThrow(() ->
//                new NotFoundException("Venue not found"));
//
//        //Válida se existe outro agendamento para o mesmo local.
//        //TODO: Testar para ver se isso está funcionando.
//        Optional<SchedulingRegisterRequest> isAvailable = schedulingRegisterRequestRepository.findExactMatchIfNotRejectedOrCancelled(
//                schedulingRegisterRequestDTO.startAt(),
//                schedulingRegisterRequestDTO.endAt(),
//                venue
//        );
//
//        if (schedulingRegisterRequestDTO.name() != null){
//            scheduling.setName(schedulingRegisterRequestDTO.name());
//        }
//        if (schedulingRegisterRequestDTO.description() != null){
//            scheduling.setDescription(schedulingRegisterRequestDTO.description());
//        }
//        if (schedulingRegisterRequestDTO.startAt() != null){
//            scheduling.setStartAt(schedulingRegisterRequestDTO.startAt());
//        }
//        if (schedulingRegisterRequestDTO.endAt() != null){
//            scheduling.setEndAt(schedulingRegisterRequestDTO.endAt());
//        }
//        if (schedulingRegisterRequestDTO.venueId() != null){
//            scheduling.setVenue(venue);
//        }
//
//        scheduling.setUpdateAt(LocalDateTime.now());
//
//        return Optional.of(schedulingRepository.save(scheduling));
//    }

    //TODO: Testar.
    @Transactional
    public Optional<Scheduling> schedulingUpdateRequest(UUID schedulingId, SchedulingRegisterRequestDTO schedulingRegisterRequestDTO){
        Scheduling scheduling = findBySchedulingId(schedulingId);

        Venue venue = venueService.findById(schedulingRegisterRequestDTO.venueId());
        schedulingValidator.validateForUpdate(schedulingRegisterRequestDTO, venue);

        if (schedulingRegisterRequestDTO.name() != null){
            scheduling.setName(schedulingRegisterRequestDTO.name());
        }
        if (schedulingRegisterRequestDTO.description() != null){
            scheduling.setDescription(schedulingRegisterRequestDTO.description());
        }
        if (schedulingRegisterRequestDTO.startAt() != null){
            scheduling.setStartAt(schedulingRegisterRequestDTO.startAt());
        }
        if (schedulingRegisterRequestDTO.endAt() != null){
            scheduling.setEndAt(schedulingRegisterRequestDTO.endAt());
        }
        if (schedulingRegisterRequestDTO.venueId() != null){
            scheduling.setVenue(venue);
        }

        scheduling.setUpdateAt(LocalDateTime.now());

        return Optional.of(schedulingRepository.save(scheduling));
    }

//    //TODO: Testar desde jeito.
//    @Transactional
//    public String schedulingDeleteRequest (UUID schedulingId){
//        SchedulingRegisterRequest schedulingRegisterRequest = findBySchedulingRequestId(schedulingId);
//        Scheduling scheduling = findBySchedulingId(schedulingId);
//
//        validateCancellationDeadline(scheduling.getStartAt());
//
//        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.CANCELLED);
//
//        return "Scheduling registration request cancelled successfully";
//    }

    //TODO: Devolver as horas da empresa.
    @Transactional
    public String schedulingDeleteRequest (UUID schedulingId){
        SchedulingRegisterRequest schedulingRegisterRequest = findBySchedulingRequestId(schedulingId);
        Scheduling scheduling = findBySchedulingId(schedulingId);

        schedulingValidator.validateForDelete(scheduling.getStartAt());

        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.CANCELLED);

        return "Scheduling registration request cancelled successfully";
    }
}