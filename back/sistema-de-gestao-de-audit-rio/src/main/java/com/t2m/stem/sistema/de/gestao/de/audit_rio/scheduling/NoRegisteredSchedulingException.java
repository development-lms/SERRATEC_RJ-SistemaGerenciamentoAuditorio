package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling;

public class NoRegisteredSchedulingException extends RuntimeException{
    public NoRegisteredSchedulingException(String message){
        super(message);
    }
}
