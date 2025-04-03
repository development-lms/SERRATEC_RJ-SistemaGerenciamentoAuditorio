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

    @GetMapping
    public ResponseEntity<List<Company>> getAllCompany(){
        List<Company> companies = companyService.getAllCompanies();

        return new ResponseEntity<>(companies, HttpStatus.OK);
    }

    @GetMapping("/{companyId}")
    public ResponseEntity<Optional<Company>> getCompanyById(@PathVariable UUID companyId){
        Optional<Company> company = companyService.getCompanyById(companyId);
        if (company.isEmpty())
            return new ResponseEntity<>(company, HttpStatus.NOT_FOUND);
        return new ResponseEntity<>(company, HttpStatus.OK);
    }

    @GetMapping("/name/{companyName}")
    public ResponseEntity<Optional<List<Company>>> getCompanyByName(@PathVariable String companyName){
        Optional<List<Company>> company = companyService.getCompanyByName(companyName);
        return new ResponseEntity<>(company, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Company> createCompany(@RequestBody CompanyDTO createCompanyDTO){
        Company  company = companyService.createCompany(createCompanyDTO);

        return new ResponseEntity<>(company, HttpStatus.CREATED);
    }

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
