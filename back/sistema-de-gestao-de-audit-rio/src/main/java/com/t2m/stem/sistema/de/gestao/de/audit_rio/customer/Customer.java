package com.t2m.stem.sistema.de.gestao.de.audit_rio.customer;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.UUID;

@Data
@Entity(name="customers")
public class Customer {
    @Id
    @GeneratedValue(generator = "UUID")
    private UUID customerId;

    @Column(name="name", nullable = false)
    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters.")
    private String name;

    @Column(name="email", nullable = false, unique = true)
    private String email; //TODO criar mascara email.
}
