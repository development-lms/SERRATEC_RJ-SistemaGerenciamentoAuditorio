package com.t2m.stem.sistema.de.gestao.de.audit_rio.company;

import lombok.Data;

@Data
public class NoRegisteredCompanyException extends RuntimeException{
    public NoRegisteredCompanyException(String message){
        super(message);
    }
}
