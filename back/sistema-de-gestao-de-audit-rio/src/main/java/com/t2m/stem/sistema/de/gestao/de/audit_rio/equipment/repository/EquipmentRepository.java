package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface EquipmentRepository extends JpaRepository<Equipment, UUID> {
    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.EquipmentsDTO(
            e.serialNumber,
            e.name,
            e.conservationStatus,
            e.available
        )
        FROM equipments e
    """)
    Page<EquipmentsDTO> findAllAsEquipmentsDto(Pageable pageable);

    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.EquipmentsDTO(
            e.serialNumber,
            e.name,
            e.conservationStatus,
            e.available
        )
        FROM equipments e
        WHERE e.equipmentId = :equipmentId
    """)
    Optional<EquipmentsDTO> findByIdAsEquipmentDto(UUID equipmentId);

    @Query("""
        SELECT new com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.EquipmentsDTO(
            e.serialNumber,
            e.name,
            e.conservationStatus,
            e.available
        )
        FROM equipments e
        WHERE e.serialNumber = :serialNumber
    """)
    Optional<EquipmentsDTO> findBySerialNumberAsEquipmentDto(String serialNumber);
}
