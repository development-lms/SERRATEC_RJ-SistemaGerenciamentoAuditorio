package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserRole;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.RequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequestRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;

@Service
@AllArgsConstructor
public class ManagerService {
    private UserRepository userRepository;
    private UserRegistrationRequestRepository userRegistrationRequestRepository;

    @Transactional
    public String approvedStatus(UUID id) {
        User user = new User();

        //TODO: Criar um consulta expecifica.
        UserRegistrationRequest userRegistrationRequest = userRegistrationRequestRepository.findById(id).orElseThrow(() ->
                new NotFoundException("User registration request not found."));

        if (userRegistrationRequest.getStatus() != RequestStatus.PENDING) {
            throw new IllegalArgumentException("Error approving");
        }

        user.setUsername(userRegistrationRequest.getUsername());
        user.setEmail(userRegistrationRequest.getEmail());
        user.setPassword(userRegistrationRequest.getPassword());
        user.setCpf(userRegistrationRequest.getCpf());
//        user.setCompany(userRegistrationRequest.getCompany());
        userRegistrationRequest.setStatus(RequestStatus.APPROVED);
        user.setRole(UserRole.COLLABORATOR);
//        userRegistrationRequest.setManagerId();  TODO: fazer isso aqui
//        userRegistrationRequest.setDecidedAt(Instant.now());

        userRepository.save(user);
        userRegistrationRequestRepository.save(userRegistrationRequest);

        return "User registration request approved successfully.";
    }

    public String failedStatus(UUID id, UserRegistrationRequestDTO userRegistrationRequestDTO) {
        UserRegistrationRequest userRegistrationRequest = userRegistrationRequestRepository.findById(id).orElseThrow(() ->
                new NotFoundException("User registration request not found."));

        if (userRegistrationRequest.getStatus() == RequestStatus.PENDING) {
            userRegistrationRequest.setStatus(RequestStatus.REJECTED);
            userRegistrationRequest.setDecidedAt(Instant.now());
            userRegistrationRequest.setRejectionReason(userRegistrationRequestDTO.rejectionReason());

            userRegistrationRequestRepository.save(userRegistrationRequest);

            return "User registration request rejected successfully.";
        }
        throw new IllegalArgumentException("Error rejecting");
    }
}
