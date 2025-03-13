package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping({"/venue", "/venues"})
@AllArgsConstructor
public class VenueController {
    private VenueService venueService;
}
