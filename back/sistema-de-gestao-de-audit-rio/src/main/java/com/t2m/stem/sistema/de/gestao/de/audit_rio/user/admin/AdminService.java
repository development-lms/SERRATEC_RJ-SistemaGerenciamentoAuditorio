package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserRole;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class AdminService {
    private UserRepository userRepository;


        @Transactional
        public String promoteToManager(UUID id) {
            User user = userRepository.findById(id)
                    .orElseThrow(() -> new NotFoundException(
                            "User not found: " + id
                    ));

            user.setRole(UserRole.MANAGER);
            userRepository.save(user);
            return String.format("User %s promoted to MANAGER", user.getUsername());
        }
}
