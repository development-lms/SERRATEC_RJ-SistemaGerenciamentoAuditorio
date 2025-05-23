package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility.model.Accessibility;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility.repository.AccessibilityRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.dto.VenueRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.dto.VenueResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.enums.VenueType;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.repository.VenueRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.SubVenue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.repository.SubVenueRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class VenueService {
    private VenueRepository venueRepository;
    private AccessibilityRepository accessibilityRepository;
    private SubVenueRepository subVenueRepository;

    public Page<VenueResponseDTO> getAllVenues(Pageable pageable){
        return venueRepository.findAll(pageable)
                .map(VenueResponseDTO::from);
    }

    public VenueResponseDTO getVenueById(UUID venueId){
        return venueRepository.findById(venueId)
                .map(VenueResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Venue not found"));
    }

    public Venue findById(UUID venueId) {
        return venueRepository.findById(venueId)
                .orElseThrow(() -> new NotFoundException("Venue not found"));
    }

//    public SubVenue findSubVenueById(UUID subVenueId) {
//        return subVenueRepository.findById(subVenueId)
//                .orElseThrow(() -> new NotFoundException("Sub venue not found"));
//    }

    //TODO: Colocar na SubVenueService.
    //Centralizar a busca e validação de sub-auditórios.
    public SubVenue findSubVenueOrThrow(UUID subVenueId, Venue venue) {
        return venue.getSubVenues().stream()
                .filter(sv -> sv.getSubVenueId().equals(subVenueId))
                .findFirst()
                .orElseThrow(() -> new NotFoundException(
                        "Sub-venue with id " + subVenueId + " not found in venue " + venue.getVenueId()));
    }

    @Transactional
    public VenueResponseDTO createVenue(VenueRequestDTO venueDTO) {
        Accessibility accessibility = accessibilityRepository.findById(venueDTO.accessibilityId())
                .orElseThrow(() -> new NotFoundException("Company not found."));

        if (venueDTO.divisible() && (venueDTO.subVenues() == null || venueDTO.subVenues().isEmpty()
        || venueDTO.venueType() != VenueType.AUDITORIUM)) {
            throw new IllegalArgumentException("Divisible venue must have at least one sub-venue");
        }

        Venue venue = new Venue();

        venue.setName(venueDTO.name());
        venue.setCapacity(venueDTO.capacity());
        venue.setSize(venueDTO.size());
        venue.setImage(venueDTO.image());
        venue.setParking(venueDTO.parking());
        venue.setAccessibility(accessibility);
        venue.setVenueType(venueDTO.venueType());
        venue.setDivisible(venueDTO.divisible());
        venue.setMaximumMonths(venueDTO.maximumMonths());
        venue.setOpeningTime(venueDTO.openingTime());
        venue.setClosingTime(venueDTO.closingTime());

        Venue savedVenue = venueRepository.save(venue);

        if (venueDTO.divisible()) {
            venueDTO.subVenues().forEach(subVenueDto -> {
                SubVenue subVenue = new SubVenue();
                subVenue.setName(subVenueDto.name());
                subVenue.setCapacity(subVenueDto.capacity());
                subVenue.setMaximumMonths(subVenueDto.maximumMonths());
                subVenue.setOpeningTime(subVenueDto.openingTime());
                subVenue.setClosingTime(subVenueDto.closingTime());
                venue.addSubVenue(subVenue);
            });

            venueRepository.save(savedVenue);
        }
        return VenueResponseDTO.from(savedVenue);
    }

    @Transactional
    public VenueResponseDTO updateVenue(UUID venueId, VenueRequestDTO venueDTO){
        Venue venue = venueRepository.findById(venueId).orElseThrow(() ->
                new NotFoundException("Venue not found"));

        if (venueDTO.name() != null){
            venue.setName(venueDTO.name());
        }
        if (venueDTO.capacity() != null){
            venue.setCapacity(venueDTO.capacity());
        }
        if (venueDTO.size() != null){
            venue.setSize(venueDTO.size());
        }
        if (venueDTO.image() != null){
            venue.setImage(venueDTO.image());
        }
        if (venueDTO.parking() != null){
            venue.setParking(venueDTO.parking());
        }

        Venue updated = venueRepository.save(venue);
        return VenueResponseDTO.from(updated);
    }

    @Transactional
    public void deleteVenue(UUID venueId){
        Optional<Venue> venue = venueRepository.findById(venueId);

        if (venue.isEmpty()){
            throw new NotFoundException("Venue not found");
        }
        venueRepository.deleteById(venueId);
    }
}
