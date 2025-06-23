package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.factory;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.enums.SchedulingRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service.VenueService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.enums.VenueType;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.SubVenue;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@AllArgsConstructor
public class SchedulingFactory {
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

        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.PENDING);
        return schedulingRegisterRequest;
    }
}
