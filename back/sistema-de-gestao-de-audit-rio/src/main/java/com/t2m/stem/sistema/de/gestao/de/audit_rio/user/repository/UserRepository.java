package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;
import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByUsername(String username);
    boolean existsByCpfAndCompany(String cpf, Company company);
    Optional<User> findByEmail(String email);

    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO(
            u.username,
            u.company.name,
            u.role
        )
        FROM users u
    """)
    Page<UsersDTO> findAllAsUserDto(Pageable pageable);

    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO(
            u.username,
            u.company.name,
            u.role
        )
        FROM users u
        WHERE u.userId = :userId
    """)
    Optional<UsersDTO> findByIdAsUserDto(UUID userId);

    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO(
            u.username,
            u.company.name,
            u.role
        )
        FROM users u
        WHERE u.username = :username
    """)
    Optional<List<UsersDTO>> findByUsernameAsUserDto(String username); // TODO Bianca, testar essa implementação para verificar se a query é condizente com a estrutura do banco de dados
}
