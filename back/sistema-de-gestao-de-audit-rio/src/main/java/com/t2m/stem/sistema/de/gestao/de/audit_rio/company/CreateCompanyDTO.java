package com.t2m.stem.sistema.de.gestao.de.audit_rio.company;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateCompanyDTO {
    @NotNull(message = "Email cannot be null.")
    @Email(message = "Email should be valid.")
    private String email; //TODO criar mascara email.

//    @NotNull(message = "Collaborator cannot be null.")
//    private List<Collaborator> collaborator;

    @NotNull(message = "CNPJ cannot be null.")
    private String cnpj; //TODO criar mascara cnpj.
}

