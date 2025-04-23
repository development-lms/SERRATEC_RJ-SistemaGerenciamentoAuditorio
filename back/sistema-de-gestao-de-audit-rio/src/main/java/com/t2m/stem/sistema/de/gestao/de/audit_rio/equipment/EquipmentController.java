package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping({"/equipment", "/equipments"})
@AllArgsConstructor
public class EquipmentController {
    private EquipmentService equipmentService;

    @PutMapping("/{equipmentId}")
    public ResponseEntity<Optional<Equipment>> updateEquipment(@PathVariable UUID equipmentId,
                                                               @RequestBody EquipmentDTO equipmentDTO){
        Optional<Equipment> equipment = equipmentService.updateEquipment(equipmentId, equipmentDTO);

        return new ResponseEntity<>(equipment, HttpStatus.OK);
    }

    @DeleteMapping("/{equipmentId}")
    public ResponseEntity<Void> deleteEquipment(@PathVariable UUID equipmentId){
        equipmentService.deleteEquipment(equipmentId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
