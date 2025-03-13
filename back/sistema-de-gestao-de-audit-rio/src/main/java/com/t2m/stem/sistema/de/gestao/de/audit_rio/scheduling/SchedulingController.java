package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/scheduling")
@AllArgsConstructor()
public class SchedulingController {
    private SchedulingService schedulingService;
}
