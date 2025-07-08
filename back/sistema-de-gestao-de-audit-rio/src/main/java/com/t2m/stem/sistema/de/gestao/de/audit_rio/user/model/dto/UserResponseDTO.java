package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.dto;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.UserRole;

public record UserResponseDTO(
        String username,
        String companyName,
        UserRole role
) {
    public static UserResponseDTO from(User user) {
        return new UserResponseDTO(
                user.getUsername(),
                user.getCompany().getName(),
                user.getRole()
        );
    }
}
