package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

public class NoRegisteredVenueException extends RuntimeException{
    public NoRegisteredVenueException(String message){
        super(message);
    }
}
