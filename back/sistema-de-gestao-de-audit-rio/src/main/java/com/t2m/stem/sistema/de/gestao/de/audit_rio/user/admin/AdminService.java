package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.UserRole;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRegistrationRequestRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class AdminService {
    private UserRepository userRepository;
    private PasswordEncoder passwordEncoder;
    private CompanyRepository companyRepository;
    private UserRegistrationRequestRepository userRegistrationRequestRepository;

    @Transactional
    public String promoteToManager(UUID id) {
        User user = userRepository.findById(id).orElseThrow(() ->
                new NotFoundException("User not found: " + id));

        user.setRole(UserRole.MANAGER);
        userRepository.save(user);
        return String.format("User %s promoted to MANAGER", user.getUsername());
    }

    public String adminCreateUser(UserDTO userDTO){
        User user = new User();

        Company company = companyRepository.findById(userDTO.companyId())
                .orElseThrow(() -> new NotFoundException("Company not found."));

        boolean cpfExists = userRepository.existsByCpfAndCompany(user.getCpf(), user.getCompany());

        if (cpfExists) {
            throw new IllegalArgumentException("CPF already registered with this company");
        }

        String encryptedPassword = passwordEncoder.encode(userDTO.password());

        user.setUsername(userDTO.username());
        user.setEmail(userDTO.email());
        user.setPassword(encryptedPassword);
        user.setCpf(userDTO.cpf());
        user.setCompany(company);
        user.setRole(UserRole.MANAGER);

        userRepository.save(user);

        return "User created successfully";
    }
}
