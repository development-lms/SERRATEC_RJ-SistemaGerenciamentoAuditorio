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
    public Venue createVenue(CreateVenueDTO createVenueDTO){
        Venue venue = new Venue();

        venue.setName(createVenueDTO.getName());
        venue.setCapacity(createVenueDTO.getCapacity());
        venue.setSize(createVenueDTO.getSize());
        venue.setImage(createVenueDTO.getImage());
        venue.setParking(createVenueDTO.getParking());
        venue.setAccessibility(createVenueDTO.getAccessibility());

        return venueRepository.save(venue);
    }

    @Transactional
    public Optional<Venue> updateVenue(UUID venueId, UpdateVenueDTO updateVenueDTO){
        Venue venue = venueRepository.findById(venueId).orElseThrow();

        if (updateVenueDTO.getName() != null){
            venue.setName(updateVenueDTO.getName());
        }
        if (updateVenueDTO.getCapacity() != null){
            venue.setCapacity(updateVenueDTO.getCapacity());
        }
        if (updateVenueDTO.getSize() != null){
            venue.setSize(updateVenueDTO.getSize());
        }
        if (updateVenueDTO.getImage() != null){
            venue.setImage(updateVenueDTO.getImage());
        }
        if (updateVenueDTO.getParking() != null){
            venue.setParking(updateVenueDTO.getParking());
        }
        if (updateVenueDTO.getAccessibility() != null){
            venue.setAccessibility(updateVenueDTO.getAccessibility());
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
