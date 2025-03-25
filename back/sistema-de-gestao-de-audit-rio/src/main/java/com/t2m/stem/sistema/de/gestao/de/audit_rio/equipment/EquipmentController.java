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

    @GetMapping
    public ResponseEntity<List<Equipment>> getAllEquipment(){
        List<Equipment> equipment = equipmentService.getAllEquipment();

        return new ResponseEntity<>(equipment, HttpStatus.OK);
    }

    @GetMapping("/{equipmentId}")
    public ResponseEntity<Optional<Equipment>> getEquipmentById(@PathVariable UUID equipmentId){
        Optional<Equipment> equipment = equipmentService.getEquipmentById(equipmentId);

        return new ResponseEntity<>(equipment, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Equipment> createEquipment(@RequestBody CreateEquipmentDTO createEquipmentDTO){
        Equipment equipment = equipmentService.createEquipment(createEquipmentDTO);

        return new ResponseEntity<>(equipment, HttpStatus.CREATED);
    }

    @PutMapping("/{equipmentId}")
    public ResponseEntity<Optional<Equipment>> updateEquipment(@PathVariable UUID equipmentId,
                                                               @RequestBody UpdateEquipmentDTO updateEquipmentDTO){
        Optional<Equipment> equipment = equipmentService.updateEquipment(equipmentId, updateEquipmentDTO);

        return new ResponseEntity<>(equipment, HttpStatus.OK);
    }

    @DeleteMapping("/{equipmentId}")
    public ResponseEntity<Void> deleteEquipment(@PathVariable UUID equipmentId){
        equipmentService.deleteEquipment(equipmentId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
