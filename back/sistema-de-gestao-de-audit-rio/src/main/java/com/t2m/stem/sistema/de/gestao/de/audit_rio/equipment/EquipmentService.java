package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.NoRegisteredCompanyException;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class EquipmentService {
    private EquipmentRepository equipmentRepository;

    public List<Equipment> getAllEquipment(){
        return equipmentRepository.findAll();
    }

    public Optional<Equipment> getEquipmentById(UUID equipmentId){
        return Optional.of(equipmentRepository.findById(equipmentId).orElseThrow(() ->
        new NoRegisteredEquipmentException("Equipment not found.")));
    }

    @Transactional
    public Equipment createEquipment(EquipmentDTO equipmentDTO){
        Equipment equipment = new Equipment();

        equipment.setSerialNumber(equipmentDTO.serialNumber());
        equipment.setName(equipmentDTO.name());
        equipment.setConservationStatus(equipmentDTO.conservationStatus());
        equipment.setAvailable(equipmentDTO.available());

        return equipmentRepository.save(equipment);
    }

    @Transactional
    public Optional<Equipment> updateEquipment(UUID equipmentId, EquipmentDTO equipmentDTO){
        Equipment equipment = equipmentRepository.findById(equipmentId).orElseThrow();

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
            throw new NoRegisteredCompanyException("Equipment not found.");
        equipmentRepository.deleteById(equipmentId);
    }
}
