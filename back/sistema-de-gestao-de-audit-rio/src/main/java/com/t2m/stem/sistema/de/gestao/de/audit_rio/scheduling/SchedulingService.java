package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.NoRegisteredCompanyException;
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
                new NoRegisteredSchedulingException("Scheduling not found")));
    }

    @Transactional
    public Scheduling createScheduling(CreateSchedulingDTO createSchedulingDTO){
        Scheduling scheduling = new Scheduling();

        scheduling.setName(createSchedulingDTO.getName());
        scheduling.setDescription(createSchedulingDTO.getDescription());
        scheduling.setStartAt(LocalDateTime.now());//ver se vai dar certo.
        scheduling.setEndAt(LocalDateTime.now());

        return schedulingRepository.save(scheduling);
    }

    @Transactional
    public Optional<Scheduling> updateScheduling(UUID schedulingId, UpdateSchedulingDTO updateSchedulingDTO){
        Scheduling scheduling = schedulingRepository.findById(schedulingId).orElseThrow();

        if (updateSchedulingDTO.getName() != null){
            scheduling.setName(updateSchedulingDTO.getName());
        }
        if (updateSchedulingDTO.getDescription() != null){
            scheduling.setDescription(updateSchedulingDTO.getDescription());
        }

        return Optional.of(schedulingRepository.save(scheduling));
    }

    @Transactional
    public void deleteScheduling(UUID schedulingId){
        Optional<Scheduling> scheduling = schedulingRepository.findById(schedulingId);

        if (scheduling.isEmpty())
            throw new NoRegisteredCompanyException("Scheduling not found");
        schedulingRepository.deleteById(schedulingId);

    }
}