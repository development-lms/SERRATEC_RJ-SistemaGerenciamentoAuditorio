package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/scheduling")
@AllArgsConstructor()
public class SchedulingController {
    private SchedulingService schedulingService;

    @GetMapping
    public ResponseEntity<List<Scheduling>> getAllScheduling(){
        List<Scheduling> scheduling = schedulingService.getAllScheduling();

        return new ResponseEntity<>(scheduling, HttpStatus.OK);
    }

    @GetMapping("/{schedulingId}")
    public ResponseEntity<Optional<Scheduling>> getSchedulingById(@PathVariable UUID schedulingId){
        Optional<Scheduling> scheduling = schedulingService.getSchedulingById(schedulingId);

        return new ResponseEntity<>(scheduling, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Scheduling> createScheduling(@RequestBody CreateSchedulingDTO createSchedulingDTO){
        Scheduling scheduling = schedulingService.createScheduling(createSchedulingDTO);

        return new ResponseEntity<>(scheduling, HttpStatus.CREATED);
    }

    @PutMapping("/{schedulingId}")
    public ResponseEntity<Optional<Scheduling>> updateScheduling(@PathVariable UUID schedulingId,
                                 @RequestBody UpdateSchedulingDTO updateSchedulingDTO){
        Optional<Scheduling> scheduling = schedulingService.updateScheduling(schedulingId, updateSchedulingDTO);

        return new ResponseEntity<>(scheduling, HttpStatus.OK);
    }

    @DeleteMapping("/{schedulingId}")
    public ResponseEntity<Void> deleteScheduling(@PathVariable UUID schedulingId){
        schedulingService.deleteScheduling(schedulingId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}