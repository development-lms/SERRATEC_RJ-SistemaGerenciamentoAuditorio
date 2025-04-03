package com.t2m.stem.sistema.de.gestao.de.audit_rio.company;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.collaborator.NoRegisteredCollaboratorException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.NoRegisteredSchedulingException;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class CompanyService {
    private CompanyRepository companyRepository;

    public List<Company> getAllCompanies(){
        return companyRepository.findAll();
    }

    public Optional<Company> getCompanyById(UUID companyId){
        return Optional.ofNullable(companyRepository.findById(companyId).orElseThrow(() ->
                new NoRegisteredCollaboratorException("Company not found.")));
    }

    public Optional<List<Company>> getCompanyByName(String companyName){
        return Optional.ofNullable(companyRepository.findByName(companyName).orElseThrow(() ->
                new NoRegisteredSchedulingException("Company not found.")));
    }

    @Transactional
    public Company createCompany(CompanyDTO companyDTO){
        Company company = new Company();

        company.setName(companyDTO.name());
        company.setEmail(companyDTO.email());
        company.setCnpj(companyDTO.cnpj());

        return companyRepository.save(company);
    }

    @Transactional
    public Optional<Company> updateCompany(UUID companyId, CompanyDTO companyDTO){
        Company company = companyRepository.findById(companyId).orElseThrow();

        if(companyDTO.name() != null){
            company.setName(companyDTO.name());
        }

        if(companyDTO.email() != null){
            company.setEmail(companyDTO.email());
        }
        if(companyDTO.cnpj() != null){
            company.setCnpj(companyDTO.cnpj());
        }

        return Optional.of(companyRepository.save(company));
    }

    @Transactional
    public void deleteCompany(UUID companyId){
        Optional<Company> company = companyRepository.findById(companyId);

        if (company.isEmpty())
            throw new NoRegisteredCompanyException("Company not found");
        companyRepository.deleteById(companyId);
    }
}
