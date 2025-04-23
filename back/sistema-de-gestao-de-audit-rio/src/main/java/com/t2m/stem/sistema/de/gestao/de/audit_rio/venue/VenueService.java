package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility.Accessibility;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility.AccessibilityRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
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

    public Page<VenuesDTO> getAllVenues(Pageable pageable){
        return venueRepository.findAllAsVenueDto(pageable);
    }

    public Optional<VenuesDTO> getVenueById(UUID venueId){
        return Optional.ofNullable(venueRepository.findByIdAsVenueDto(venueId).orElseThrow(() ->
                new NotFoundException("Venue not found")));
    }

    @Transactional
    public String createVenue(VenueDTO venueDTO){
        Accessibility accessibility = accessibilityRepository.findById(venueDTO.accessibilityId())
                .orElseThrow(() -> new NotFoundException("Company not found."));

        Venue venue = new Venue();

        venue.setName(venueDTO.name());
        venue.setCapacity(venueDTO.capacity());
        venue.setSize(venueDTO.size());
        venue.setImage(venueDTO.image());
        venue.setParking(venueDTO.parking());
        venue.setAccessibility(accessibility);
        venue.setVenueType(venueDTO.venueType());

        venueRepository.save(venue);
        return "Venue created successfully";
    }

    @Transactional
    public String updateVenue(UUID venueId, VenueDTO venueDTO){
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

        venueRepository.save(venue);
        return "Venue updated successfully";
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
