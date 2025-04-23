package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.Scheduling;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.schedulingRegisterRequest.SchedulingRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserRole;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.admin.AssignEmployeeToCompanyDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.RequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRejectedRequest.UserRejectedRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRejectedRequest.UserRejectedRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRejectedRequest.UserRejectedRequestRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@AllArgsConstructor
public class ManagerService {
    private UserRepository userRepository;
    private UserRegistrationRequestRepository userRegistrationRequestRepository;
    private UserRejectedRequestRepository userRejectedRequestRepository;
    private CompanyRepository companyRepository;
    private SchedulingRegisterRequestRepository schedulingRegisterRequestRepository;

    @Transactional
    public String approveUser(UUID id) {
        UserRegistrationRequest userRegistrationRequest = validateUser(id, userRegistrationRequestRepository);
        User user = new User();
        validateCpf(user, userRepository);


        user.setUsername(userRegistrationRequest.getUsername());
        user.setEmail(userRegistrationRequest.getEmail());
        user.setPassword(userRegistrationRequest.getPassword());
        user.setCpf(userRegistrationRequest.getCpf());
        user.setCompany(userRegistrationRequest.getCompany());
        userRegistrationRequest.setStatus(RequestStatus.APPROVED);
        user.setRole(UserRole.COLLABORATOR);
//        userRegistrationRequest.setManagerId();  //TODO: fazer isso aqui
        userRegistrationRequest.setDecidedAt(LocalDateTime.now());

        userRepository.save(user);
        userRegistrationRequestRepository.save(userRegistrationRequest);

        return "User registration request approved successfully.";
    }

    public String rejectUser(UUID id, UserRejectedRequestDTO userRejectedRequestDTO) {
        UserRejectedRequest userRejectedRequest = new UserRejectedRequest();

        UserRegistrationRequest userRegistrationRequest = validateUser(id, userRegistrationRequestRepository);

        userRejectedRequest.setUsername(userRegistrationRequest.getUsername());
        userRejectedRequest.setEmail(userRegistrationRequest.getEmail());
        userRejectedRequest.setPassword(userRegistrationRequest.getPassword());
        userRejectedRequest.setCpf(userRegistrationRequest.getCpf());
        userRejectedRequest.setCompany(userRegistrationRequest.getCompany());
        userRejectedRequest.setStatus(RequestStatus.REJECTED);
//        userRejectedRequest.setManagerId();  TODO: fazer isso aqui
        userRejectedRequest.setDecidedAt(Instant.now());
        userRejectedRequest.setRejectionReason(userRejectedRequestDTO.rejectionReason());

        userRejectedRequestRepository.save(userRejectedRequest);

        return "User registration request rejected successfully.";
    }

    public String assignEmployeeToCompany(UUID id, AssignEmployeeToCompanyDTO assignEmployeeToCompanyDTO) {
        UserRegistrationRequest userRegistrationRequest = userRegistrationRequestRepository.findById(id).orElseThrow(() ->
                new NotFoundException("User registration request not found."));

        Company company = companyRepository.findById(assignEmployeeToCompanyDTO.companyId())
                .orElseThrow(() -> new NotFoundException("Company not found."));

        User user = new User();
        validateCpf(user, userRepository);

        user.setUsername(userRegistrationRequest.getUsername());
        user.setEmail(assignEmployeeToCompanyDTO.email());
        user.setPassword(userRegistrationRequest.getPassword());
        user.setCpf(userRegistrationRequest.getCpf());
        user.setCompany(company);
        userRegistrationRequest.setStatus(RequestStatus.APPROVED);
        user.setRole(UserRole.COLLABORATOR);
//        userRegistrationRequest.setManagerId();  //TODO: fazer isso aqui
        userRegistrationRequest.setDecidedAt(LocalDateTime.now());

        userRepository.save(user);
        userRegistrationRequestRepository.save(userRegistrationRequest);

        return "User registration request approved successfully.";
    }

    @Transactional
    public void removeEmployee(UUID userId, UUID companyId) {
        var user = userRepository.findById(userId).orElseThrow(() ->
                new NotFoundException("User not found"));

        var company = companyRepository.findById(companyId).orElseThrow(() ->
                new NotFoundException("Company not found"));

        if (!user.getCompany().getCompanyId().equals(company.getCompanyId())) {
            throw new IllegalArgumentException("User does not belong to this company");
        }

        user.setCompany(null);
        userRepository.save(user);

    }

    @Transactional
    public String approveScheduling(UUID id) {
        SchedulingRegisterRequest schedulingRegisterRequest = validateScheduling(id, schedulingRegisterRequestRepository);
        Scheduling scheduling = new Scheduling();

        scheduling.setName(schedulingRegisterRequest.getName());
        scheduling.setDescription(schedulingRegisterRequest.getDescription());
        scheduling.setStartAt(schedulingRegisterRequest.getStartAt());
        scheduling.setEndAt(schedulingRegisterRequest.getEndAt());
        scheduling.setCreatedAt(LocalDateTime.now());
        scheduling.setCompany(schedulingRegisterRequest.getCompany());
        scheduling.setVenue(schedulingRegisterRequest.getVenue());

        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.APPROVED);
        schedulingRegisterRequest.setDecidedAt(LocalDateTime.now());

        schedulingRegisterRequestRepository.save(schedulingRegisterRequest);

        return "Scheduling registration request approved successfully.";
    }

    @Transactional
    public String rejectScheduling(UUID id) {
        SchedulingRegisterRequest schedulingRegisterRequest = validateScheduling(id, schedulingRegisterRequestRepository);

        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.REJECTED);
        schedulingRegisterRequest.setDecidedAt(LocalDateTime.now());

        schedulingRegisterRequestRepository.save(schedulingRegisterRequest);

        return "Scheduling registration request rejected successfully.";
    }


    private UserRegistrationRequest validateUser(
            UUID id,
            UserRegistrationRequestRepository requestRepo
    ) {
        UserRegistrationRequest request = requestRepo.findById(id)
                .orElseThrow(() -> new NotFoundException("User registration request not found."));

        if (request.getStatus() != RequestStatus.PENDING) {
            throw new IllegalArgumentException("Error approving");
        }

        return request;
    }

    private SchedulingRegisterRequest validateScheduling(
            UUID id,
            SchedulingRegisterRequestRepository schedulingRequestRepository
    ){
        SchedulingRegisterRequest schedulingRegisterRequest = schedulingRequestRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Scheduling registration request not found."));

        if (schedulingRegisterRequest.getStatus() != SchedulingRequestStatus.PENDING) {
            throw new IllegalArgumentException("Error approving");
        }

        return schedulingRegisterRequest;
    }

    private void validateCpf(User user, UserRepository userRepo) {
        if (userRepo.existsByCpfAndCompany(user.getCpf(), user.getCompany())) {
            throw new IllegalArgumentException("CPF already registered");
        }
    }
}
