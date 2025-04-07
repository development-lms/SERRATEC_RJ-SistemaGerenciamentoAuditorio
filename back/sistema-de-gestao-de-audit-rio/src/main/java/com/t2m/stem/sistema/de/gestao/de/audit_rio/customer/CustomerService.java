package com.t2m.stem.sistema.de.gestao.de.audit_rio.customer;

import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class CustomerService {
    private CustomerRepository customerRepository;

    //Métodos de auxílio.
    private boolean isValidCPF(String cpf) {
        return cpf != null && cpf.length() == 11 && cpf.matches("\\d{11}");
    }

    private boolean isValidCNPJ(String cnpj) {
        return cnpj != null && cnpj.length() == 11 && cnpj.matches("\\d{14}");
    }

    //---------------------------------------------------------------------------------//

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public Optional<Customer> getCustomerById(UUID customerId) {
        return Optional.of(customerRepository.findById(customerId).get());
    }

    public ClienteResponseDTO saveCustomer(CustomerDTO customerDTO) {
        String document = customerDTO.info().replaceAll("[^0-9]", "");

        if (isValidCPF(document)){
            Individual individual = new Individual();

            individual.setName(customerDTO.name());
            individual.setEmail(customerDTO.email());
            individual.setCpf(customerDTO.info());

            customerRepository.save(individual);

            return new ClienteResponseDTO("Cliente registrado com sucesso");
        } else if (isValidCNPJ(document)) {
            LegalEntity legalEntity = new LegalEntity();

            legalEntity.setName(customerDTO.name());
            legalEntity.setCnpj(customerDTO.info());
            legalEntity.setEmail(customerDTO.email());

            customerRepository.save(legalEntity);

            return new ClienteResponseDTO("Cliente registrado com sucesso");
        } else {
            throw new IllegalArgumentException("Documento inválido. Informe um CPF ou CNPJ válido.");
        }
    }





}
