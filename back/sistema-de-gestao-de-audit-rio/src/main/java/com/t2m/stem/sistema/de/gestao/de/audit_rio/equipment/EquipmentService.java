package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.NoRegisteredCompanyException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.UpdateCompanyDTO;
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
    public Equipment createEquipment(CreateEquipmentDTO createEquipmentDTO){
        Equipment equipment = new Equipment();

        equipment.setSerialNumber(createEquipmentDTO.getSerialNumber());
        equipment.setName(createEquipmentDTO.getName());
        equipment.setConservationStatus(createEquipmentDTO.getConservationStatus());
        equipment.setAvailable(createEquipmentDTO.getAvailable());

        return equipmentRepository.save(equipment);
    }

    @Transactional
    public Optional<Equipment> updateEquipment(UUID equipmentId, UpdateEquipmentDTO updateEquipmentDTO){
        Equipment equipment = equipmentRepository.findById(equipmentId).orElseThrow();

        if (updateEquipmentDTO.getSerialNumber() != null){
            equipment.setSerialNumber(updateEquipmentDTO.getSerialNumber());
        }
        if (updateEquipmentDTO.getName() != null){
            equipment.setName(updateEquipmentDTO.getName());
        }
        if (updateEquipmentDTO.getConservationStatus() != null){
            equipment.setConservationStatus(updateEquipmentDTO.getConservationStatus());
        }
        if (updateEquipmentDTO.getAvailable() != null){
            equipment.setAvailable(updateEquipmentDTO.getAvailable());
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
