package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.service.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.UserRole;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class AdminRoleService {
    private UserRepository userRepository;

    @Transactional
    public UserResponseDTO promoteToManager(UUID id) {
        User user = userRepository.findById(id).orElseThrow(() ->
                new NotFoundException("User not found: " + id));

        if (user.getRole() == UserRole.MANAGER) {
            throw new IllegalArgumentException("User is already a manager");
        }

        user.setRole(UserRole.MANAGER);
        User promoted = userRepository.save(user);

        return UserResponseDTO.from(promoted);
    }
}
