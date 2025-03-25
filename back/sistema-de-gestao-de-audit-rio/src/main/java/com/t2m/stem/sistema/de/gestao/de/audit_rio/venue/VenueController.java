package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping({"/venue", "/venues"})
@AllArgsConstructor
public class VenueController {
    private VenueService venueService;

    @GetMapping
    public ResponseEntity<List<Venue>> getAllVenues(){
        List<Venue> venue = venueService.getAllVenues();

        return new ResponseEntity<>(venue, HttpStatus.OK);
    }

    @GetMapping("/{venueId}")
    public ResponseEntity<Optional<Venue>> getVenueById(@PathVariable UUID venueId){
        Optional<Venue> venue = venueService.getVenueById(venueId);

        return new ResponseEntity<>(venue, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Venue> createVenue(@RequestBody CreateVenueDTO createVenueDTO){
        Venue venue = venueService.createVenue(createVenueDTO);

        return new ResponseEntity<>(venue ,HttpStatus.CREATED);
    }

    @PutMapping("/{venueId}")
    public ResponseEntity<Optional<Venue>> updateVenue(@PathVariable UUID venueId,
                                                       @RequestBody UpdateVenueDTO updateVenueDTO){
        Optional<Venue> venue = venueService.updateVenue(venueId, updateVenueDTO);

        return new ResponseEntity<>(venue, HttpStatus.OK);
    }

    @DeleteMapping("/{venueId}")
    public ResponseEntity<Void> deleteVenue(@PathVariable UUID venueId){
        venueService.deleteVenue(venueId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
