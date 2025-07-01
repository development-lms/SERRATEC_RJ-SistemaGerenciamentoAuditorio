package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.service.user;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserRegistrationResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.RequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.UserRegistrationRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserRegistrationRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRegistrationRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.UUID;

@Service
@AllArgsConstructor
public class UserService {
    private UserRepository userRepository;
    private UserRegistrationRequestRepository userRegistrationRequestRepository;
    private PasswordEncoder passwordEncoder;
    private CompanyRepository companyRepository;
    private UserValidator userValidator;

    public Page<UserResponseDTO> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable)
                .map(UserResponseDTO::from);
    }

    public Page<UserResponseDTO> getAllUsersByCompany(Pageable pageable) {
        User currentUser = userValidator.getAuthenticatedUser();
        UUID companyId = currentUser.getCompany().getCompanyId();

        return userRepository.findByCompanyCompanyId(companyId, pageable)
                .map(UserResponseDTO::from);
    }

    public Page<UserRegistrationResponseDTO> getAllRequestUsers(Pageable pageable) {
        return userRegistrationRequestRepository.findAll(pageable)
                .map(UserRegistrationResponseDTO::from);
    }

    public Page<UserRegistrationResponseDTO> getAllRequestUsersByCompany(Pageable pageable) {
        User currentUser = userValidator.getAuthenticatedUser();
        UUID companyId = currentUser.getCompany().getCompanyId();

        return userRegistrationRequestRepository.findByCompanyCompanyId(companyId, pageable)
                .map(UserRegistrationResponseDTO::from);
    }

    public List<UserRegistrationResponseDTO> getUserByStatusPending(){
        List<UserRegistrationRequest> userRegistrationRequests = userRegistrationRequestRepository
                .findByStatus(RequestStatus.PENDING)
                .orElseThrow(() -> new NotFoundException("No user registration requests found as pending."));

        return userRegistrationRequests.stream()
                .map(UserRegistrationResponseDTO::from)
                .toList();
    }

    public UserResponseDTO getUserById(UUID userId) {
        return userRepository.findById(userId)
                .map(UserResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("User not found."));
    }

    public UserResponseDTO getUserByIdManager(UUID userId) {
        User currentUser = userValidator.getAuthenticatedUser();
        UUID companyId = currentUser.getCompany().getCompanyId();

        if( !userRepository.existsByUserIdAndCompanyCompanyId(userId, companyId)) {
            throw new NotFoundException("User not found in the current company.");
        }

        return userRepository.findById(userId)
                .map(UserResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("User not found."));
    }

    public List<UserResponseDTO> getUserByUsername(String username) {
        return Collections.singletonList(userRepository.findByUsername(username)
                .map(UserResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("User not found.")));
    }

    public List<UserRegistrationResponseDTO> getUserByStatus(RequestStatus status){
        List<UserRegistrationRequest> userRegistrationRequests = userRegistrationRequestRepository.findByStatus(status)
                .orElseThrow(() -> new NotFoundException("No user registration requests found with the specified status."));

        return userRegistrationRequests.stream()
                .map(UserRegistrationResponseDTO::from)
                .toList();
    }

//    public List<UserRegistrationResponseDTO> getUserByStatusByCompany(RequestStatus status){
//        User currentUser = userValidator.getAuthenticatedUser();
//        UUID companyId = currentUser.getCompany().getCompanyId();
//
//        if( !userRegistrationRequestRepository.existsByStatusAndCompanyCompanyId(userId, companyId)) {
//            throw new NotFoundException("User not found in the current company.");
//        }
//
//        List<UserRegistrationRequest> userRegistrationRequests = userRegistrationRequestRepository.findByStatus(status)
//                .orElseThrow(() -> new NotFoundException("No user registration requests found with the specified status."));
//
//        return userRegistrationRequests.stream()
//                .map(UserRegistrationResponseDTO::from)
//                .toList();
//    }

    public UserRegistrationResponseDTO userRegistrationRequest(UserRegistrationRequestDTO userRegistrationRequestDTO){
        String encryptedPassword = passwordEncoder.encode(userRegistrationRequestDTO.password());

        Company company = companyRepository.findById(userRegistrationRequestDTO.companyId())
                .orElseThrow(() -> new NotFoundException("Company not found."));

        userValidator.validateRequestCpfByCompanyId(userRegistrationRequestDTO, userRepository);

        UserRegistrationRequest userRegistrationRequest = createUserRegistrationRequest(userRegistrationRequestDTO,
                encryptedPassword, company);

        UserRegistrationRequest created =  userRegistrationRequestRepository.save(userRegistrationRequest);

        return UserRegistrationResponseDTO.from(created);
    }

    private UserRegistrationRequest createUserRegistrationRequest(UserRegistrationRequestDTO userRegistrationRequestDTO,
                                               String encryptedPassword, Company company){
        UserRegistrationRequest userRegistrationRequest = new UserRegistrationRequest();

        userRegistrationRequest.setUsername(userRegistrationRequestDTO.username());
        userRegistrationRequest.setEmail(userRegistrationRequestDTO.email());
        userRegistrationRequest.setPassword(encryptedPassword);
        userRegistrationRequest.setCpf(userRegistrationRequestDTO.cpf());
        userRegistrationRequest.setCompany(company);
        userRegistrationRequest.setStatus(RequestStatus.PENDING);
        userRegistrationRequest.setManagerId(userRegistrationRequestDTO.managerId());
        userRegistrationRequest.setPhotoUrl(userRegistrationRequestDTO.photoUrl());
        userRegistrationRequest.setPhoneNumber(userRegistrationRequestDTO.phoneNumber());
        userRegistrationRequest.setRgNumber(userRegistrationRequestDTO.rgNumber());

        return userRegistrationRequest;
    }
}
