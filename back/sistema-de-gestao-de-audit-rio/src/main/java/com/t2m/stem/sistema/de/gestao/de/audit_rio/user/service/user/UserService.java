package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.service.user;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserRegistrationResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.RequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.UserRegistrationRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserRegistrationRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRegistrationRequestRepository;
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

    public Page<UserResponseDTO> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable)
                .map(UserResponseDTO::from);
    }

    public UserResponseDTO getUserById(UUID userId) {
        return userRepository.findById(userId)
                .map(UserResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("User not found."));
    }

    //TODO: Testar e verificar se esse é o melhor método para buscar o usuário pelo nome.
    public List<UserResponseDTO> getUserByUsername(String username) {
        return Collections.singletonList(userRepository.findByUsername(username)
                .map(UserResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("User not found."))); // TODO após verificação estrutura melhor a entrega dessa informação para o usuário;
    }

    //TODO: Testar
    //TODO: Verificar a saída de dados.
    public List<UserRegistrationResponseDTO> getUserByStatus(RequestStatus status){
        List<UserRegistrationRequest> userRegistrationRequests = userRegistrationRequestRepository.findByStatus(status)
                .orElseThrow(() -> new NotFoundException("Scheduling not found"));
        if (userRegistrationRequests.isEmpty()) {
            throw new NotFoundException("No user registration requests found with the specified status.");
        }

        return userRegistrationRequests.stream()
                .map(UserRegistrationResponseDTO::from)
                .toList();
    }

    //TODO: Utilizar o validator para validar o usuário.
    public UserRegistrationResponseDTO userRegistrationRequest(UserRegistrationRequestDTO userRegistrationRequestDTO){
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

        UserRegistrationRequest created =  userRegistrationRequestRepository.save(userRegistrationRequest);

        return UserRegistrationResponseDTO.from(created);
    }
}
