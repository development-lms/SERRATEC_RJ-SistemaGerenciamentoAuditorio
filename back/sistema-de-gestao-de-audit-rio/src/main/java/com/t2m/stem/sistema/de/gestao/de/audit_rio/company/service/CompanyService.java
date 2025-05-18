package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.CompanyHoursQuota;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.CompanyResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.CompanyRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.CompanyQuotaRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyHoursQuotaRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.Equipment;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@AllArgsConstructor
public class CompanyService {
    private CompanyRepository companyRepository;
    private CompanyHoursQuotaRepository companyHoursQuotaRepository;

    public Page<CompanyResponseDTO> getAllCompanies(Pageable pageable) {
        return companyRepository.findAll(pageable)
                .map(CompanyResponseDTO::from);
    }

    public CompanyResponseDTO getCompanyById(UUID companyId){
        return companyRepository.findById(companyId)
                .map(CompanyResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Company not found"));
    }

    // TODO Bianca, testar para ver se o resultado é o esperado.
    public List<CompanyResponseDTO> getCompanyByName(String name){
        List<Company> companies = companyRepository.findByName(name);
        if (companies.isEmpty()) {
            throw new NotFoundException("Company not found");
        }
        return companies.stream()
                .map(CompanyResponseDTO::from)
                .toList();
    }

    @Transactional
    public CompanyResponseDTO createCompany(CompanyRequestDTO companyDTO, CompanyQuotaRequestDTO companyHoursQuotaDTO) {
        Company company = new Company();

        company.setName(companyDTO.name());
        company.setEmail(companyDTO.email());
        company.setCnpj(companyDTO.cnpj());
//        company.setTotalHours(companyDTO.totalHours());
//        company.setVenueTypeHours(companyDTO.venueTypeHours());

        company = companyRepository.save(company);

        CompanyHoursQuota quota = new CompanyHoursQuota();
        quota.setCompany(company);
        quota.setMonthlyLimitHours(companyHoursQuotaDTO.monthlyLimitHours());
        quota.setConsumedHours(companyHoursQuotaDTO.consumedHours());
        quota.setAdditionalHoursApproved(companyHoursQuotaDTO.additionalHoursApproved());
        companyHoursQuotaRepository.save(quota);

        return CompanyResponseDTO.from(company);
    }

    //TODO: Testar.
    @Transactional
    public CompanyResponseDTO updateCompany(UUID companyId, CompanyRequestDTO companyDTO) {
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new NotFoundException("Company not found"));

        if (companyDTO.name() != null) {
            company.setName(companyDTO.name());
        }

        if (companyDTO.email() != null) {
            company.setEmail(companyDTO.email());
        }

        if (companyDTO.cnpj() != null) {
            company.setCnpj(companyDTO.cnpj());
        }

        Company updated = companyRepository.save(company);

        return CompanyResponseDTO.from(updated);
    }

    @Transactional
    public void deleteCompany(UUID companyId){
        companyRepository.findById(companyId)
                .orElseThrow(() -> new NotFoundException("Company not found"));

        companyRepository.deleteById(companyId);
    }
}
