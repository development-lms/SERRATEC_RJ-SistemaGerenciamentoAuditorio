package com.t2m.stem.sistema.de.gestao.de.audit_rio.company;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.ExceptionHandlerController;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class CompanyService {
    private CompanyRepository companyRepository;
    private ExceptionHandlerController exceptionHandlerController;

    public Page<CompaniesDTO> getAllCompanies(Pageable pageable) {
        return companyRepository.findAllAsCompanyDto(pageable);
    }

    public Optional<CompaniesDTO> getCompanyById(UUID companyId){
        return Optional.ofNullable(companyRepository.findByIdAsCompaniesDto(companyId).orElseThrow(() ->
                new NotFoundException("Company not found")));
    }

    public Optional<List<CompaniesDTO>> getCompanyByName(String name){
        return companyRepository.findByName(name);
    }

    @Transactional
    public String createCompany(CompanyDTO companyDTO){
        Company company = new Company();

        company.setName(companyDTO.name());
        company.setEmail(companyDTO.email());
        company.setCnpj(companyDTO.cnpj());

        companyRepository.save(company);
        return "Company created successfully";
    }

    @Transactional
    public Optional<Company> updateCompany(UUID companyId, CompanyDTO companyDTO){
        Company company = companyRepository.findById(companyId).orElseThrow(() ->
                new NotFoundException("Company not found"));;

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
            throw new NotFoundException("Company not found");
        companyRepository.deleteById(companyId);
    }
}
