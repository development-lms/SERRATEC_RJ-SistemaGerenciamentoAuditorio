package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.UserRole;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.admin.AssignEmployeeToCompanyDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.RequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.UserRegistrationRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRegistrationRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.UserRejectedRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserRejectedRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRejectedRequestRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.stereotype.Service;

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
    private SchedulingRepository schedulingRepository;

    @Transactional
    public String approveUser(UUID id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();

        User currentUser = userRepository.findByUsername(currentUsername)
                .orElseThrow(() -> new RuntimeException("Logged in user not found"));

        UserRegistrationRequest userRegistrationRequest = validateUser(id, userRegistrationRequestRepository);
        User user = new User();
        validateCpf(user, userRepository);

        user.setUsername(userRegistrationRequest.getUsername());
        user.setEmail(userRegistrationRequest.getEmail());
        user.setPassword(userRegistrationRequest.getPassword());
        user.setCpf(userRegistrationRequest.getCpf());
        user.setCompany(userRegistrationRequest.getCompany());
        user.setRole(UserRole.COLLABORATOR);
        userRegistrationRequest.setStatus(RequestStatus.APPROVED);
        userRegistrationRequest.setManagerId(currentUser.getUserId());
        userRegistrationRequest.setDecidedAt(LocalDateTime.now());

        userRepository.save(user);
        userRegistrationRequestRepository.save(userRegistrationRequest);

        return "User registration request approved successfully.";
    }

    public String rejectUser(UUID id, UserRejectedRequestDTO userRejectedRequestDTO) {
        UserRejectedRequest userRejectedRequest = new UserRejectedRequest();

        User currentUser = getAuthenticatedUser();

        UserRegistrationRequest userRegistrationRequest = validateUser(id, userRegistrationRequestRepository);

        userRejectedRequest.setUsername(userRegistrationRequest.getUsername());
        userRejectedRequest.setEmail(userRegistrationRequest.getEmail());
        userRejectedRequest.setPassword(userRegistrationRequest.getPassword());
        userRejectedRequest.setCpf(userRegistrationRequest.getCpf());
        userRejectedRequest.setCompany(userRegistrationRequest.getCompany());
        userRejectedRequest.setStatus(RequestStatus.REJECTED);
        userRejectedRequest.setManagerId(currentUser.getUserId());
        userRejectedRequest.setDecidedAt(LocalDateTime.now());
        userRejectedRequest.setRejectionReason(userRejectedRequestDTO.rejectionReason());

        userRegistrationRequest.setStatus(RequestStatus.REJECTED);
        userRegistrationRequest.setDecidedAt(LocalDateTime.now());
        userRegistrationRequest.setManagerId(currentUser.getUserId());
        userRegistrationRequest.setRejectionReason(userRejectedRequestDTO.rejectionReason());

        userRegistrationRequestRepository.save(userRegistrationRequest);
        userRejectedRequestRepository.save(userRejectedRequest);

        return "User registration request rejected successfully.";
    }

    public String assignEmployeeToCompany(UUID id, AssignEmployeeToCompanyDTO assignEmployeeToCompanyDTO) {
        UserRegistrationRequest userRegistrationRequest = userRegistrationRequestRepository.findById(id).orElseThrow(() ->
                new NotFoundException("User registration request not found."));

        Company company = companyRepository.findById(assignEmployeeToCompanyDTO.companyId())
                .orElseThrow(() -> new NotFoundException("Company not found."));

        User user = new User();

        User currentUser = getAuthenticatedUser();

        validateCpf(user, userRepository);

        user.setUsername(userRegistrationRequest.getUsername());
        user.setEmail(assignEmployeeToCompanyDTO.email());
        user.setPassword(userRegistrationRequest.getPassword());
        user.setCpf(userRegistrationRequest.getCpf());
        user.setCompany(company);
        userRegistrationRequest.setStatus(RequestStatus.APPROVED);
        user.setRole(UserRole.COLLABORATOR);
        userRegistrationRequest.setManagerId(currentUser.getUserId());  //TODO: Testar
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

//    //TODO: Ver se está salvando na tabela de agendamentos.
//    @Transactional
//    public String approveScheduling(UUID id) {
//        SchedulingRegisterRequest schedulingRegisterRequest = validateScheduling(id, schedulingRegisterRequestRepository);
//        Scheduling scheduling = new Scheduling();
//
//        scheduling.setName(schedulingRegisterRequest.getName());
//        scheduling.setDescription(schedulingRegisterRequest.getDescription());
//        scheduling.setStartAt(schedulingRegisterRequest.getStartAt());
//        scheduling.setEndAt(schedulingRegisterRequest.getEndAt());
//        scheduling.setCreatedAt(LocalDateTime.now());
//        scheduling.setCompany(schedulingRegisterRequest.getCompany());
//        scheduling.setVenue(schedulingRegisterRequest.getVenue());
//
//        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.APPROVED);
//        schedulingRegisterRequest.setDecidedAt(LocalDateTime.now());
//
//        schedulingRegisterRequestRepository.save(schedulingRegisterRequest);
//        schedulingRepository.save(scheduling);
//
//        return "Scheduling registration request approved successfully.";
//    }

//    @Transactional
//    public String rejectScheduling(UUID id) {
//        SchedulingRegisterRequest schedulingRegisterRequest = validateScheduling(id, schedulingRegisterRequestRepository);
//
//        schedulingRegisterRequest.setStatus(SchedulingRequestStatus.REJECTED);
//        schedulingRegisterRequest.setDecidedAt(LocalDateTime.now());
//
//        schedulingRegisterRequestRepository.save(schedulingRegisterRequest);
//
//        return "Scheduling registration request rejected successfully.";
//    }


    private UserRegistrationRequest validateUser(UUID id, UserRegistrationRequestRepository requestRepo) {
        UserRegistrationRequest request = requestRepo.findById(id)
                .orElseThrow(() -> new NotFoundException("User registration request not found."));

        if (request.getStatus() != RequestStatus.PENDING) {
            throw new IllegalArgumentException("Error approving");
        }
        return request;
    }

//    private SchedulingRegisterRequest validateScheduling(
//            UUID id,
//            SchedulingRegisterRequestRepository schedulingRequestRepository
//    ){
//        SchedulingRegisterRequest schedulingRegisterRequest = schedulingRequestRepository.findById(id)
//                .orElseThrow(() -> new NotFoundException("Scheduling registration request not found."));
//
//        if (schedulingRegisterRequest.getStatus() != SchedulingRequestStatus.PENDING) {
//            throw new IllegalArgumentException("Error approving");
//        }
//        return schedulingRegisterRequest;
//    }

    private void validateCpf(User user, UserRepository userRepo) {
        if (userRepo.existsByCpfAndCompany(user.getCpf(), user.getCompany())) {
            throw new IllegalArgumentException("CPF already registered");
        }
    }

    private User getAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();

        return userRepository.findByUsername(currentUsername)
                .orElseThrow(() -> new RuntimeException("Logged in user not found"));

    }
}
