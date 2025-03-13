package com.t2m.stem.sistema.de.gestao.de.audit_rio.equipament;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping({"/equipament", "/equipaments"})
@AllArgsConstructor
public class EquipamentController {
    private EquipamentService equipamentService;
}
