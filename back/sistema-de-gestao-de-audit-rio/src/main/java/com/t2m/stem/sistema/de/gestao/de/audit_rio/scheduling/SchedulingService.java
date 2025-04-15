package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class SchedulingService {
    private SchedulingRepository schedulingRepository;

    public List<Scheduling> getAllScheduling(){
        return schedulingRepository.findAll();
    }

    public Optional<Scheduling> getSchedulingById(UUID schedulingId){
        return Optional.ofNullable(schedulingRepository.findById(schedulingId).orElseThrow(() ->
                new NotFoundException("Scheduling not found")));
    }

    @Transactional
    public Scheduling createScheduling(SchedulingDTO schedulingDTO){
        Scheduling scheduling = new Scheduling();

        scheduling.setName(schedulingDTO.name());
        scheduling.setDescription(schedulingDTO.description());
        scheduling.setStartAt(LocalDateTime.now());
        scheduling.setEndAt(LocalDateTime.now());//
        scheduling.setCreatedAt(LocalDateTime.now());

        return schedulingRepository.save(scheduling);
    }

    @Transactional
    public Optional<Scheduling> updateScheduling(UUID schedulingId, SchedulingDTO schedulingDTO){
        Scheduling scheduling = schedulingRepository.findById(schedulingId).orElseThrow(() ->
                new NotFoundException("Scheduling not found"));

        if (schedulingDTO.name() != null){
            scheduling.setName(schedulingDTO.name());
        }
        if (schedulingDTO.description() != null){
            scheduling.setDescription(schedulingDTO.description());
        }

        return Optional.of(schedulingRepository.save(scheduling));
    }

    @Transactional
    public void deleteScheduling(UUID schedulingId){
        Optional<Scheduling> scheduling = schedulingRepository.findById(schedulingId);

        if (scheduling.isEmpty())
            throw new NotFoundException("Scheduling not found");
        schedulingRepository.deleteById(schedulingId);

    }
}