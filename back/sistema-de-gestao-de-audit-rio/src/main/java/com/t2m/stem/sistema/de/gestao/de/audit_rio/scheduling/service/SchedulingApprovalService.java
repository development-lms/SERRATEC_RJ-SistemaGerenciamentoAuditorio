package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.Scheduling;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRejectedResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRejectedRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRejectedRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.enums.SchedulingRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@AllArgsConstructor
public class SchedulingApprovalService {
    private SchedulingRegisterRequestRepository schedulingRegisterRequestRepository;
    private SchedulingRepository schedulingRepository;
    private UserValidator userValidator;
    private SchedulingRejectedRequestRepository schedulingRejectedRequestRepository;

    //TODO: Ver se está salvando na tabela de agendamentos, todos os dados.
    @Transactional
    public SchedulingResponseDTO approveScheduling(UUID id) {
        SchedulingRegisterRequest schedulingRegisterRequest = validateScheduling(id, schedulingRegisterRequestRepository);
        Scheduling scheduling = new Scheduling();
        User userCurrent = userValidator.getAuthenticatedUser();

        scheduling.setName(schedulingRegisterRequest.getName());
        scheduling.setDescription(schedulingRegisterRequest.getDescription());
        scheduling.setStartAt(schedulingRegisterRequest.getStartAt());
        scheduling.setEndAt(schedulingRegisterRequest.getEndAt());
        scheduling.setCreatedAt(LocalDateTime.now());
        scheduling.setCompany(schedulingRegisterRequest.getCompany());
        scheduling.setVenue(schedulingRegisterRequest.getVenue());

        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.APPROVED);
        schedulingRegisterRequest.setDecidedAt(LocalDateTime.now());
        schedulingRegisterRequest.setDecidedBy(userCurrent.getUserId());

        schedulingRegisterRequestRepository.save(schedulingRegisterRequest);
        Scheduling created = schedulingRepository.save(scheduling);

        return SchedulingResponseDTO.from(created);
    }

    //TODO: Testar.
    //TODO: Ver se está salvando na tabela de agendamentos, todos os dados.
    @Transactional
    public SchedulingRejectedResponseDTO rejectScheduling(UUID id, SchedulingRegisterRequestDTO schedulingRegisterRequestDTO) {
        SchedulingRegisterRequest schedulingRegisterRequest = validateScheduling(id, schedulingRegisterRequestRepository);
        SchedulingRejectedRequest schedulingRejectedRequest = new SchedulingRejectedRequest();

        User userCurrent = userValidator.getAuthenticatedUser();

        schedulingRejectedRequest.setName(schedulingRegisterRequest.getName());
        schedulingRejectedRequest.setDescription(schedulingRegisterRequest.getDescription());
        schedulingRejectedRequest.setStartAt(schedulingRegisterRequest.getStartAt());
        schedulingRejectedRequest.setEndAt(schedulingRegisterRequest.getEndAt());
        schedulingRejectedRequest.setCreatedAt(LocalDateTime.now());
        schedulingRejectedRequest.setCompany(schedulingRegisterRequest.getCompany()); //TODO: Ver se tem que pegar do usuario logado?
        schedulingRejectedRequest.setVenue(schedulingRegisterRequest.getVenue());
        schedulingRejectedRequest.setStatus(SchedulingRequestStatus.REJECTED);
        schedulingRejectedRequest.setDecidedAt(LocalDateTime.now());
        schedulingRejectedRequest.setDecidedBy(userCurrent.getUserId());
        schedulingRejectedRequest.setRejectionReason(schedulingRegisterRequestDTO.rejectionReason());

        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.REJECTED);
        schedulingRegisterRequest.setDecidedAt(LocalDateTime.now());
        schedulingRegisterRequest.setDecidedBy(userCurrent.getUserId());
        schedulingRegisterRequest.setRejectionReason(schedulingRegisterRequestDTO.rejectionReason());

        SchedulingRejectedRequest rejectedRequest = schedulingRejectedRequestRepository.save(schedulingRejectedRequest);
        schedulingRegisterRequestRepository.save(schedulingRegisterRequest);

        return SchedulingRejectedResponseDTO.from(rejectedRequest);
    }

    private SchedulingRegisterRequest validateScheduling(
            UUID id,
            SchedulingRegisterRequestRepository schedulingRequestRepository
    ){
        SchedulingRegisterRequest schedulingRegisterRequest = schedulingRequestRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Scheduling registration request not found."));

        if (schedulingRegisterRequest.getStatus() != SchedulingRequestStatus.PENDING) {
            throw new IllegalArgumentException("Error: Scheduling registration request already processed.");
        }
        return schedulingRegisterRequest;
    }
}
