package com.t2m.stem.sistema.de.gestao.de.audit_rio.company;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping({"/company", "/companies"})
@AllArgsConstructor
public class CompanyController {
    private CompanyService companyService;

    @PutMapping("/{companyId}")
    public ResponseEntity<Optional<Company>> updateCompany(@PathVariable UUID companyId,
                                                           @RequestBody CompanyDTO companyDTO){
        Optional<Company> company = companyService.updateCompany(companyId, companyDTO);
        return new ResponseEntity<>(company, HttpStatus.OK);
    }

    @DeleteMapping("/{companyId}")
    public ResponseEntity<Void> deleteCompany(@PathVariable UUID companyId){
        companyService.deleteCompany(companyId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
