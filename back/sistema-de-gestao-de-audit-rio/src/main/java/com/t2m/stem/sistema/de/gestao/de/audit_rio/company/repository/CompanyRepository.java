package com.t2m.stem.sistema.de.gestao.de.audit_rio.company;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CompanyRepository extends JpaRepository<Company, UUID> {
    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompanyDTO(
            c.name,
            c.email,
            c.cnpj
        )
        FROM companies c
        WHERE c.name = :name
    """)
    Optional<List<CompanyDTO>> findByName(String name);

    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompaniesDTO(
            c.name,
            c.cnpj
        )
        FROM companies c
    """)
    Page<CompaniesDTO> findAllAsCompanyDto(Pageable pageable);

    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompaniesDTO(
            c.name,
            c.cnpj
        )
        FROM companies c
        WHERE c.companyId = :companyId
    """)
    Optional<CompaniesDTO> findByIdAsCompaniesDto(UUID companyId);

    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompaniesDTO(
            c.name,
            c.cnpj
        )
        FROM companies c
        WHERE c.name = :name
    """)
    Page<CompaniesDTO> findAllAsCompaniesDto(Pageable pageable);
}
