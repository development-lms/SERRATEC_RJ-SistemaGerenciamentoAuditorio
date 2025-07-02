package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.service.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class CollaboratorUserService {
    private UserValidator userValidator;
    private UserRepository userRepository;

    public UserResponseDTO getUserById(UUID userId) {
        userValidator.validateCollaborator(userId);

        User currentUser = userValidator.getAuthenticatedUser();
        UUID companyId = currentUser.getCompany().getCompanyId();

        return userRepository.findByUserIdAndCompanyCompanyId(userId, companyId)
                .map(UserResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("User not found."));
    }
}