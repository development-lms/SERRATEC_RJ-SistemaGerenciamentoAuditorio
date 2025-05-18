package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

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

    public Page<EquipmentsDTO> getAllEquipment(Pageable pageable){
        return equipmentRepository.findAllAsEquipmentsDto(pageable);
    }

    public Optional<EquipmentsDTO> getEquipmentById(UUID equipmentId){
        return Optional.of(equipmentRepository.findByIdAsEquipmentDto(equipmentId).orElseThrow(() ->
        new NotFoundException("Equipment not found.")));
    }

    public Optional<EquipmentsDTO> getEquipmentBySerialNumber(String serialNumber){
        return Optional.of(equipmentRepository.findBySerialNumberAsEquipmentDto(serialNumber).orElseThrow(() ->
                new NotFoundException("Equipment not found.")));
    }

    @Transactional
    public String createEquipment(EquipmentDTO equipmentDTO){
        Equipment equipment = new Equipment();

        equipment.setSerialNumber(equipmentDTO.serialNumber());
        equipment.setName(equipmentDTO.name());
        equipment.setConservationStatus(equipmentDTO.conservationStatus());
        equipment.setAvailable(equipmentDTO.available());

        equipmentRepository.save(equipment);
        return "Equipment created successfully.";
    }

    @Transactional
    public Optional<Equipment> updateEquipment(UUID equipmentId, EquipmentDTO equipmentDTO){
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

        return Optional.of(equipmentRepository.save(equipment));
    }

    @Transactional
    public void deleteEquipment(UUID equipmentId){
        Optional<Equipment> equipment = equipmentRepository.findById(equipmentId);

        if (equipment.isEmpty())
            throw new NotFoundException("Equipment not found.");
        equipmentRepository.deleteById(equipmentId);
    }
}
