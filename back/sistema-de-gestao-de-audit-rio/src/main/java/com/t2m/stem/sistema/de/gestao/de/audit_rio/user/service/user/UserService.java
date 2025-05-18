package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.service.user;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.RequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.UserRegistrationRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserRegistrationRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRegistrationRequestRepository;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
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

    public List<UsersDTO> getUserByUsername(String username) {
        return userRepository.findByUsernameAsUserDto(username).orElseThrow(() ->
                new NotFoundException("User not found.")); // TODO após verificação estrutura melhor a entrega dessa informação para o usuário;
    }

    //TODO: Testar
    // criar um metodo para validar o cpf
    public Optional<List<UserRegistrationRequest>> getUserByStatus(RequestStatus status){
        return Optional.ofNullable(userRegistrationRequestRepository.findByStatus(status).orElseThrow(() ->
                new NotFoundException("Scheduling not found")));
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
        userRegistrationRequest.setPhotoUrl(userRegistrationRequestDTO.photoUrl());
        userRegistrationRequest.setPhoneNumber(userRegistrationRequestDTO.phoneNumber());
        userRegistrationRequest.setRgNumber(userRegistrationRequestDTO.rgNumber());

        userRegistrationRequestRepository.save(userRegistrationRequest);

        return "User registration request created successfully";
    }
}
