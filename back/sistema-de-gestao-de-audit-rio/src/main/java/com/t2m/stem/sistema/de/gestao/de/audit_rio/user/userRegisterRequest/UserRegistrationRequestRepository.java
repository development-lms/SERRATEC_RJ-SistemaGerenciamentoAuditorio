package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface UserRegistrationRequestRepository extends JpaRepository<UserRegistrationRequest, UUID> {
//    @Query("""
//        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UsersRegistrationRequestDTO(
//            u.username,
//            u.company.name
//        )
//        FROM users_registration_request u
//        WHERE u.status = :status
//    """)
//    UsersRegistrationRequestDTO findByStatus(@Param("status") RequestStatus status/*, Pageable pageable*/);
}
