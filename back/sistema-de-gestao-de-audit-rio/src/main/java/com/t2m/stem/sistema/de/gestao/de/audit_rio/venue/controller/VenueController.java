package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.controller;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service.VenueService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping({"/venue", "/venues"})
@AllArgsConstructor
public class VenueController {
    private VenueService venueService;

}
