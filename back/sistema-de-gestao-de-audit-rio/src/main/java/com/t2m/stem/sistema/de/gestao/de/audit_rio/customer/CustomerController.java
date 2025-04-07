package com.t2m.stem.sistema.de.gestao.de.audit_rio.customer;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping({"/customer", "/customers"})
@AllArgsConstructor
public class CustomerController {
    private CustomerService customerService;

    @PostMapping
    public ResponseEntity<ClienteResponseDTO> createCustomer(@RequestBody CustomerDTO customerDTO) {
        var customer = customerService.saveCustomer(customerDTO);

        return ResponseEntity.status(HttpStatus.CREATED).body(customer);
    }
}
