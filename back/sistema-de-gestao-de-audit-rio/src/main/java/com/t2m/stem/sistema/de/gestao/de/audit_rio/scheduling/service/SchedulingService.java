package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.factory.SchedulingFactory;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingResponseDTO;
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
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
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
    private VenueService venueService;
    private SchedulingValidator schedulingValidator;
    private SchedulingFactory schedulingFactory;
    private UserValidator userValidator;


    //TODO: Criar filtro.
    public Page<SchedulingResponseDTO> getAllScheduling(Pageable pageable) {
        return schedulingRepository.findAll(pageable)
                .map(SchedulingResponseDTO::from);
    }

    public List<SchedulingRegisterResponseDTO> getSchedulingByStatus(SchedulingRequestStatus status) {
        List<SchedulingRegisterRequest> schedulingRegisterRequests = schedulingRegisterRequestRepository.findByStatus(status);

        if (schedulingRegisterRequests.isEmpty()) {
            throw new NotFoundException("Status not found");
        }

        return schedulingRegisterRequests.stream()
                .map(SchedulingRegisterResponseDTO::from)
                .toList();
    }

    //TODO: Testar.
    public SchedulingResponseDTO getSchedulingById(UUID schedulingId) {
        return schedulingRepository.findById(schedulingId)
                .map(SchedulingResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));
    }

    public SchedulingRegisterRequest findBySchedulingRequestId(UUID schedulingId) {
        return schedulingRegisterRequestRepository.findById(schedulingId)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));
    }

    //TODO: Testar.
    public SchedulingRegisterResponseDTO schedulingRegistrationRequest(SchedulingRegisterRequestDTO requestDTO) {
        User currentUser = userValidator.getAuthenticatedUser();
        Venue venue = venueService.findById(requestDTO.venueId());

        schedulingValidator.validateForCreate(requestDTO, venue);

        SchedulingRegisterRequest scheduling = schedulingFactory.create(requestDTO, currentUser, venue);
        SchedulingRegisterRequest schedulingRegisterRequest = schedulingRegisterRequestRepository.save(scheduling);

        return SchedulingRegisterResponseDTO.from(schedulingRegisterRequest);
    }

    //TODO: Testar, lógica modificada.
    @Transactional
    public SchedulingRegisterResponseDTO schedulingUpdateRequest(UUID schedulingId, SchedulingRegisterRequestDTO schedulingRegisterRequestDTO) {
        SchedulingRegisterRequest schedulingRequest = schedulingRegisterRequestRepository.findById(schedulingId)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));

        Venue venue = venueService.findById(schedulingRegisterRequestDTO.venueId());
        schedulingValidator.validateForUpdate(schedulingRegisterRequestDTO, venue);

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

    //TODO: Devolver as horas da empresa.
    //TODO: Ver se dessa maneira está correto.
    @Transactional
    public void schedulingDeleteRequest (UUID schedulingId){
        SchedulingRegisterRequest schedulingRegisterRequest = findBySchedulingRequestId(schedulingId);
        Scheduling scheduling = findBySchedulingId(schedulingId);

        schedulingValidator.validateForDelete(scheduling.getStartAt());

        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.CANCELLED);

        schedulingRepository.delete(scheduling);
    }

    private Scheduling findBySchedulingId(UUID schedulingId) {
        return schedulingRepository.findById(schedulingId)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));
    }
}