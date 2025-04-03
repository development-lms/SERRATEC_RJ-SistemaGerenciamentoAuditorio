package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.NoRegisteredCompanyException;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class VenueService {
    private VenueRepository venueRepository;

    public List<Venue> getAllVenues(){
        return venueRepository.findAll();
    }

    public Optional<Venue> getVenueById(UUID venueId){
        return Optional.ofNullable(venueRepository.findById(venueId).orElseThrow(() ->
                new NoRegisteredVenueException("Venue not found")));
    }

    @Transactional
    public Venue createVenue(VenueDTO venueDTO){
        Venue venue = new Venue();

        venue.setName(venueDTO.name());
        venue.setCapacity(venueDTO.capacity());
        venue.setSize(venueDTO.size());
        venue.setImage(venueDTO.image());
        venue.setParking(venueDTO.parking());
        venue.setAccessibility(venueDTO.accessibility());

        return venueRepository.save(venue);
    }

    @Transactional
    public Optional<Venue> updateVenue(UUID venueId, VenueDTO venueDTO){
        Venue venue = venueRepository.findById(venueId).orElseThrow();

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
        if (venueDTO.accessibility() != null){
            venue.setAccessibility(venueDTO.accessibility());
        }

        return Optional.of(venueRepository.save(venue));
    }

    @Transactional
    public void deleteVenue(UUID venueId){
        Optional<Venue> venue = venueRepository.findById(venueId);

        if (venue.isEmpty()){
            throw new NoRegisteredCompanyException("Venue not found");
        }
        venueRepository.deleteById(venueId);
    }
}
