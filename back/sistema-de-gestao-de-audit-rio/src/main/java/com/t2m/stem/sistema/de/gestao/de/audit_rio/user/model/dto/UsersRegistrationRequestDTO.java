package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserRole;
import jakarta.validation.constraints.Size;

public record UsersRegistrationRequestDTO(
        String username,
        @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")
        String companyName
) {
}
