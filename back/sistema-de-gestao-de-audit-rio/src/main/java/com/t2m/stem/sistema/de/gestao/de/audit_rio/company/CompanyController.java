package com.t2m.stem.sistema.de.gestao.de.audit_rio.company;

import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping({"/company", "/companies"})
@AllArgsConstructor
public class CompanyController {
    private CompanyService companyService;
}
