package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.collaborator;

import lombok.Data;

@Data
public class NoRegisteredCollaboratorException  extends RuntimeException{
    public NoRegisteredCollaboratorException(String message) {
        super(message);
    }
}
