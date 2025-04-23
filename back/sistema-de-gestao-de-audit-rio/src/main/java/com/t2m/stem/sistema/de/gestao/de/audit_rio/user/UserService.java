package com.t2m.stem.sistema.de.gestao.de.audit_rio.user;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.RequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequestRepository;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class UserService {
    private UserRepository userRepository;
    private UserRegistrationRequestRepository userRegistrationRequestRepository;
    private PasswordEncoder passwordEncoder;
    private CompanyRepository companyRepository;

    public Page<UsersDTO> getAllUsers(Pageable pageable) {
        return userRepository.findAllAsUserDto(pageable);
    }

    public UsersDTO getUserById(UUID userId) {
        return userRepository.findByIdAsUserDto(userId).orElseThrow(() ->
                new NotFoundException("User not found."));
    }

    public UsersDTO getUserByUsername(String username) {
        return userRepository.findByUsernameAsUserDto(username).orElseThrow(() ->
                new NotFoundException("User not found."));
    }

    public String userRegistrationRequest(UserRegistrationRequestDTO userRegistrationRequestDTO){
       UserRegistrationRequest userRegistrationRequest = new UserRegistrationRequest();
       String encryptedPassword = passwordEncoder.encode(userRegistrationRequestDTO.password());

        Company company = companyRepository.findById(userRegistrationRequestDTO.companyId())
                .orElseThrow(() -> new NotFoundException("Company not found."));


        boolean cpfExists = userRepository.existsByCpfAndCompany(
                userRegistrationRequest.getCpf(),
                userRegistrationRequest.getCompany()
        );

        if (cpfExists) {
            throw new IllegalArgumentException("CPF already registered with this company");
        }

        userRegistrationRequest.setUsername(userRegistrationRequestDTO.username());
        userRegistrationRequest.setEmail(userRegistrationRequestDTO.email());
        userRegistrationRequest.setPassword(encryptedPassword);
        userRegistrationRequest.setCpf(userRegistrationRequestDTO.cpf());
        userRegistrationRequest.setCompany(company);
        userRegistrationRequest.setStatus(RequestStatus.PENDING);
        userRegistrationRequest.setManagerId(userRegistrationRequestDTO.managerId());
        userRegistrationRequest.setDecidedAt(userRegistrationRequestDTO.decidedAt());
//        userRegistrationRequest.setRejectionReason(userRegistrationRequestDTO.rejectionReason());

          userRegistrationRequestRepository.save(userRegistrationRequest);

        return "User registration request created successfully";
    }
}
