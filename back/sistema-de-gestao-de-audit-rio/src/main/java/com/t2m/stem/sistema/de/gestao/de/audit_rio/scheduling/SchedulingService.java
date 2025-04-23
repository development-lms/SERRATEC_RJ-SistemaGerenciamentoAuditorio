package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest.SchedulingRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.VenueRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.VenueType;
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


    public List<Scheduling> getAllScheduling(){
        return schedulingRepository.findAll();
    }

    public Optional<Scheduling> getSchedulingById(UUID schedulingId){
        return Optional.ofNullable(schedulingRepository.findById(schedulingId).orElseThrow(() ->
                new NotFoundException("Scheduling not found")));
    }

    @Transactional
    public Scheduling createScheduling(SchedulingDTO schedulingDTO){
        Scheduling scheduling = new Scheduling();

        scheduling.setName(schedulingDTO.name());
        scheduling.setDescription(schedulingDTO.description());
        scheduling.setStartAt(LocalDateTime.now());
        scheduling.setEndAt(LocalDateTime.now());//
        scheduling.setCreatedAt(LocalDateTime.now());

        return schedulingRepository.save(scheduling);
    }

    //Collaborator
    public String schedulingRegistrationRequest(SchedulingRegisterRequestDTO schedulingRegisterRequestDTO){
        SchedulingRegisterRequest schedulingRegisterRequest = new SchedulingRegisterRequest();

        Venue venue = venueRepository.findById(schedulingRegisterRequestDTO.venueId()).orElseThrow(() ->
                new NotFoundException("Venue not found"));

        SchedulingRegisterRequest isAvailable = schedulingRegisterRequestRepository.findByStartAtAndEndAtAndVenue(
                schedulingRegisterRequestDTO.startAt(),
                schedulingRegisterRequestDTO.endAt(),
                venue
        );

       // if (venue.getVenueType() == VenueType.COWORKING || venue.getVenueType() == VenueType.MEETING_ROOM){
        if (isAvailable != null) {
            throw new IllegalArgumentException("Scheduling already registered for this date.");
        }
        schedulingRegisterRequest.setName(schedulingRegisterRequestDTO.name());
        schedulingRegisterRequest.setDescription(schedulingRegisterRequestDTO.description());
        schedulingRegisterRequest.setStartAt(schedulingRegisterRequestDTO.startAt());
        schedulingRegisterRequest.setEndAt(schedulingRegisterRequestDTO.endAt());
        schedulingRegisterRequest.setCreatedAt(LocalDateTime.now());
//        schedulingRegisterRequest.setCompany();//TODO: De quem está logado.
        schedulingRegisterRequest.setVenue(venue);
        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.PENDING);

        schedulingRegisterRequestRepository.save(schedulingRegisterRequest);

        return "Scheduling registration request created successfully";
    }

    public String schedulingRegistrationRequestt(SchedulingRegisterRequestDTO schedulingRegisterRequestDTO){
        Venue venue = venueRepository.findById(schedulingRegisterRequestDTO.venueId()).orElseThrow(() ->
                new NotFoundException("Venue not found"));
        if (venue.getVenueType() == VenueType.COWORKING || venue.getVenueType() == VenueType.MEETING_ROOM){
        }

        return "";
    }



    @Transactional
    public Optional<Scheduling> updateScheduling(UUID schedulingId, SchedulingDTO schedulingDTO){
        Scheduling scheduling = schedulingRepository.findById(schedulingId).orElseThrow(() ->
                new NotFoundException("Scheduling not found"));

        if (schedulingDTO.name() != null){
            scheduling.setName(schedulingDTO.name());
        }
        if (schedulingDTO.description() != null){
            scheduling.setDescription(schedulingDTO.description());
        }

        return Optional.of(schedulingRepository.save(scheduling));
    }

    @Transactional
    public void deleteScheduling(UUID schedulingId){
        Optional<Scheduling> scheduling = schedulingRepository.findById(schedulingId);

        if (scheduling.isEmpty())
            throw new NotFoundException("Scheduling not found");
        schedulingRepository.deleteById(schedulingId);

    }
}