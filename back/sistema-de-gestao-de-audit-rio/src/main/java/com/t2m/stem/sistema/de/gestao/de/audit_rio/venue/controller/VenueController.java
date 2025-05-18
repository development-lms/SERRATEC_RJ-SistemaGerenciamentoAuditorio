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

}
