package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByUsername(String username);
//    List<User> findByUsername(String name);
    boolean existsByCpfAndCompany(String cpf, Company company);
    boolean existsByCpfAndCompanyCompanyId(String cpf, UUID company);
    Optional<User> findByEmail(String email);

}
