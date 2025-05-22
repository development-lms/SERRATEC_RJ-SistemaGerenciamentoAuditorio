package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.service.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.UserRegistrationRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserRegistrationRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.RequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.UserRole;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRegistrationRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class AdminUserService {
    private UserRepository userRepository;
    private PasswordEncoder passwordEncoder;
    private CompanyRepository companyRepository;
    private UserValidator userValidator;
    private UserRegistrationRequestRepository userRegistrationRequestRepository;

    //TODO: Testar.
    @Transactional
    public UserResponseDTO adminCreateUser(UserRequestDTO requestDTO){
        String encryptedPassword = passwordEncoder.encode(requestDTO.password());

        Company company = companyRepository.findById(requestDTO.companyId())
                .orElseThrow(() -> new NotFoundException("Company not found."));

        userValidator.validateCpfByCompanyId(requestDTO, userRepository);

        User user = createUser(requestDTO, encryptedPassword, company);
        createUserRegistrationRequest(requestDTO, encryptedPassword, company);

        User created = userRepository.save(user);

        return UserResponseDTO.from(created);
    }

    private User createUser(UserRequestDTO userRequestDTO, String encryptedPassword, Company company) {
        User user = new User();

        user.setUsername(userRequestDTO.username());
        user.setEmail(userRequestDTO.email());
        user.setPassword(encryptedPassword);
        user.setCpf(userRequestDTO.cpf());
        user.setCompany(company);
        user.setPhotoUrl(userRequestDTO.photoUrl());
        user.setPhoneNumber(userRequestDTO.phoneNumber());
        user.setRgNumber(userRequestDTO.rgNumber());
        user.setRole(UserRole.MANAGER);

        return user;
    }

    private void createUserRegistrationRequest(UserRequestDTO userRequestDTO,
                                               String encryptedPassword, Company company) {
        UserRegistrationRequest userRegistrationRequest = new UserRegistrationRequest();

        userRegistrationRequest.setUsername(userRequestDTO.username());
        userRegistrationRequest.setEmail(userRequestDTO.email());
        userRegistrationRequest.setPassword(encryptedPassword);
        userRegistrationRequest.setCpf(userRequestDTO.cpf());
        userRegistrationRequest.setCompany(company);
        userRegistrationRequest.setStatus(RequestStatus.APPROVED);
        userRegistrationRequest.setPhotoUrl(userRequestDTO.photoUrl());
        userRegistrationRequest.setPhoneNumber(userRequestDTO.phoneNumber());
        userRegistrationRequest.setRgNumber(userRequestDTO.rgNumber());

        userRegistrationRequestRepository.save(userRegistrationRequest);
    }
}
