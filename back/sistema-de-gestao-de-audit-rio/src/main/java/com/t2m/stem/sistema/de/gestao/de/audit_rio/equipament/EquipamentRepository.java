package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipament;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface EquipamentRepository extends JpaRepository<Equipament, UUID> {
}
