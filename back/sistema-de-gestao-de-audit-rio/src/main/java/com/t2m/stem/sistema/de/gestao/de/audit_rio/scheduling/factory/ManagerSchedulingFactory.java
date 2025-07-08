package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.factory;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.Scheduling;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.enums.SchedulingRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.SubVenue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.enums.VenueType;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service.VenueService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@AllArgsConstructor
public class ManagerSchedulingFactory {
    private VenueService venueService;
    private UserValidator userValidator;

    public SchedulingRegisterRequest create(SchedulingRegisterRequestDTO requestDTO, User user, Venue venue) {
        SchedulingRegisterRequest schedulingRegisterRequest = new SchedulingRegisterRequest();

        schedulingRegisterRequest.setName(requestDTO.name());
        schedulingRegisterRequest.setDescription(requestDTO.description());
        schedulingRegisterRequest.setStartAt(requestDTO.startAt());
        schedulingRegisterRequest.setEndAt(requestDTO.endAt());
        schedulingRegisterRequest.setCreatedAt(LocalDateTime.now());
        schedulingRegisterRequest.setCreatedBy(userValidator.getAuthenticatedUser().getUserId());
        schedulingRegisterRequest.setCompany(userValidator.getAuthenticatedUser().getCompany());//TODO: Testar
        schedulingRegisterRequest.setVenue(venue);

        if (requestDTO.subVenueId() != null) {
            SubVenue subVenue = venueService.findSubVenueOrThrow(requestDTO.subVenueId(), venue);
            schedulingRegisterRequest.setSubVenue(subVenue);
        }

        if (venue.getVenueType() == VenueType.AUDITORIUM) {
            if (requestDTO.BookingPeriod() == null) {
                throw new IllegalArgumentException("Choose a shift for your auditorium scheduling(morning, afternoon or full time)");
            }
            schedulingRegisterRequest.setBookingPeriod(requestDTO.BookingPeriod());
        }

        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.APPROVED);
        return schedulingRegisterRequest;
    }

    //TODO: Trocar o Scheduling, por dto.
    //TODO: Testar;
    public Scheduling createScheduling(SchedulingRegisterRequestDTO requestDTO, User user, Venue venue) {
        Scheduling scheduling = new Scheduling();

        scheduling.setName(requestDTO.name());
        scheduling.setDescription(requestDTO.description());
        scheduling.setStartAt(requestDTO.startAt());
        scheduling.setEndAt(requestDTO.endAt());
        scheduling.setCreatedAt(LocalDateTime.now());
        scheduling.setCreatedBy(userValidator.getAuthenticatedUser().getUserId());
        scheduling.setCompany(userValidator.getAuthenticatedUser().getCompany());
        scheduling.setVenue(venue);

        if (requestDTO.subVenueId() != null) {
            SubVenue subVenue = venueService.findSubVenueOrThrow(requestDTO.subVenueId(), venue);
            scheduling.setSubVenue(subVenue);
        }

        if (venue.getVenueType() == VenueType.AUDITORIUM) {
            if (requestDTO.BookingPeriod() == null) {
                throw new IllegalArgumentException("Choose a shift for your auditorium scheduling(morning, afternoon or full time)");
            }
            scheduling.setBookingPeriod(requestDTO.BookingPeriod());
        }

        return scheduling;
    }

    private SchedulingRegisterRequest validateScheduling(
            UUID id,
            SchedulingRegisterRequestRepository schedulingRequestRepository
    ){
        SchedulingRegisterRequest schedulingRegisterRequest = schedulingRequestRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Scheduling registration request not found."));

        if (schedulingRegisterRequest.getStatus() != SchedulingRequestStatus.PENDING) {
            throw new IllegalArgumentException("Error: Scheduling registration request already processed.");
        }
        return schedulingRegisterRequest;
    }
}
