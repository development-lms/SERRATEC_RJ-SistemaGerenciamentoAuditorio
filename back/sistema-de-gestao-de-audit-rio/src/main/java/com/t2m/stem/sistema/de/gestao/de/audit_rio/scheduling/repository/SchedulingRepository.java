package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.Scheduling;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface SchedulingRepository extends JpaRepository<Scheduling, UUID> {
}
