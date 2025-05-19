package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.Equipment;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.dto.EquipmentRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.dto.EquipmentResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.repository.EquipmentRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class EquipmentService {
    private EquipmentRepository equipmentRepository;

    public Page<EquipmentResponseDTO> getAllEquipment(Pageable pageable){
        return equipmentRepository.findAll(pageable)
                .map(EquipmentResponseDTO::from);
    }

    public EquipmentResponseDTO getEquipmentById(UUID equipmentId){
        return equipmentRepository.findById(equipmentId)
                .map(EquipmentResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Equipment not found."));

    }

    public EquipmentResponseDTO getEquipmentBySerialNumber(String serialNumber){
        return equipmentRepository.findBySerialNumber(serialNumber)
                .map(EquipmentResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Equipment not found."));
    }

    @Transactional
    public EquipmentResponseDTO createEquipment(EquipmentRequestDTO equipmentDTO){
        Equipment equipment = new Equipment();

        equipment.setSerialNumber(equipmentDTO.serialNumber());
        equipment.setName(equipmentDTO.name());
        equipment.setConservationStatus(equipmentDTO.conservationStatus());
        equipment.setAvailable(equipmentDTO.available());

        Equipment created = equipmentRepository.save(equipment);

        return EquipmentResponseDTO.from(created);
    }

    @Transactional
    public EquipmentResponseDTO updateEquipment(UUID equipmentId, EquipmentRequestDTO equipmentDTO){
        Equipment equipment = equipmentRepository.findById(equipmentId).orElseThrow(() ->
                new NotFoundException("Equipment not found."));

        if (equipmentDTO.serialNumber() != null){
            equipment.setSerialNumber(equipmentDTO.serialNumber());
        }
        if (equipmentDTO.name() != null){
            equipment.setName(equipmentDTO.name());
        }
        if (equipmentDTO.conservationStatus() != null){
            equipment.setConservationStatus(equipmentDTO.conservationStatus());
        }
        if (equipmentDTO.available() != null){
            equipment.setAvailable(equipmentDTO.available());
        }

        Equipment updated = equipmentRepository.save(equipment);

        return EquipmentResponseDTO.from(updated);
    }

    @Transactional
    public void deleteEquipment(UUID equipmentId){
        equipmentRepository.findById(equipmentId)
                .orElseThrow(() -> new NotFoundException("Equipment not found."));

        equipmentRepository.deleteById(equipmentId);
    }
}
