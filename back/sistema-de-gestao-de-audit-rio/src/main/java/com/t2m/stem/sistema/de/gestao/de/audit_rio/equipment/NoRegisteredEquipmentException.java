package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

public class NoRegisteredEquipmentException extends RuntimeException{
    public NoRegisteredEquipmentException(String message){
        super(message);
    }
}
