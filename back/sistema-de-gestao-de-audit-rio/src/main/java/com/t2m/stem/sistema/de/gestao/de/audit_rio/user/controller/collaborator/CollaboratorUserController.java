package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.controller.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto.UserResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.service.collaborator.CollaboratorUserService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/collaborator")
@AllArgsConstructor
public class CollaboratorUserController {
    private CollaboratorUserService collaboratorUserService;

    @PreAuthorize("hasRole('COLLABORATOR')")
    @GetMapping({"/user/{userId}"})
    public ResponseEntity<UserResponseDTO> getUserById(@PathVariable UUID userId) {
        var user = collaboratorUserService.getUserById(userId);
        return ResponseEntity.ok(user);
    }
}
