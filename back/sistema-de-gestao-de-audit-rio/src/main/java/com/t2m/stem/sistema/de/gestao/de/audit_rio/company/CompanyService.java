package com.t2m.stem.sistema.de.gestao.de.audit_rio.company;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.collaborator.NoRegisteredCollaboratorException;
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
                new NoRegisteredCollaboratorException("Company not found")));
    }

    @Transactional
    public Company createCompany(CreateCompanyDTO createCompanyDTO){
        Company company = new Company();

        company.setEmail(createCompanyDTO.getEmail());
        company.setCnpj(createCompanyDTO.getCnpj());

        return companyRepository.save(company);
    }

    @Transactional
    public Optional<Company> updateCompany(UUID companyId, UpdateCompanyDTO updateCompanyDTO){
        Company company = companyRepository.findById(companyId).orElseThrow();

        if(updateCompanyDTO.getEmail() != null){
            company.setEmail(updateCompanyDTO.getEmail());
        }
        if(updateCompanyDTO.getCnpj() != null){
            company.setCnpj(updateCompanyDTO.getCnpj());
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
