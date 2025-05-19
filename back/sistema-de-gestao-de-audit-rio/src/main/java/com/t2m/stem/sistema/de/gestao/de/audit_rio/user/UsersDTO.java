package com.t2m.stem.sistema.de.gestao.de.audit_rio.user;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.enums.UserRole;

public record UsersDTO(
        String username,
//        @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")
        String companyName,
        UserRole role
) {}
