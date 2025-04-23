package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility.Accessibility;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility.AccessibilityDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility.AccessibilityService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompaniesDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompanyDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.CompanyService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.Equipment;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.EquipmentDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.EquipmentService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.EquipmentsDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UsersDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.VenueDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.VenueService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.VenuesDTO;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/admin")
@AllArgsConstructor
public class AdminController {
    private AdminService adminService;
    private UserService userService;
    private CompanyService companyService;
    private EquipmentService equipmentService;
    private VenueService venueService;
    private AccessibilityService accessibilityService;

    @PreAuthorize("hasAnyRole('ADMIN')")
    @PostMapping({"/{managerId}"})
    public ResponseEntity<String> promoteToManager(@PathVariable UUID managerId) {
        var manager = adminService.promoteToManager(managerId);
        return ResponseEntity.ok(manager);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @PostMapping({"/user"})
    public ResponseEntity<String> adminCreateUser(@RequestBody UserDTO userDTO) {
        var user = adminService.adminCreateUser(userDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/users"})
    public ResponseEntity<Page<UsersDTO>> getAllUsers(
            @PageableDefault(page = 0,
                    size = 20,
                    sort = {"company.name"},
                    direction = Sort.Direction.ASC)Pageable pageable
            ) {
        var users = userService.getAllUsers(pageable);
        return ResponseEntity.ok(users);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/user/{userId}"})
    public ResponseEntity<UsersDTO> getUserById(@PathVariable UUID userId) {
        var user = userService.getUserById(userId);
        return ResponseEntity.ok(user);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/user/username/{username}"})
    public ResponseEntity<UsersDTO> getUserByUsername(@PathVariable String username) {
        var user = userService.getUserByUsername(username);
        return ResponseEntity.ok(user);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @PostMapping({"/company"})
    public ResponseEntity<String> createCompany(@RequestBody CompanyDTO companyDTO) {
        var company = companyService.createCompany(companyDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(company);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/company"})
    public ResponseEntity<Page<CompaniesDTO>> getAllCompany(
            @PageableDefault(page = 0,
                    size = 20,
                    sort = "name")Pageable pageable){
        var companies = companyService.getAllCompanies(pageable);
        return ResponseEntity.ok(companies);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/company/{companyId}"})
    public ResponseEntity<Optional<CompaniesDTO>> getCompanyById(@PathVariable UUID companyId) {
        var company = companyService.getCompanyById(companyId);
        return ResponseEntity.ok(company);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/company/name/{name}"})
    public ResponseEntity<Optional<List<CompaniesDTO>>> getCompanyByName(@PathVariable String name) {
        var company = companyService.getCompanyByName(name);
        return ResponseEntity.ok(company);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @PutMapping({"/company/{companyId}"})
    public ResponseEntity<Optional<Company>> updateCompany(@PathVariable UUID companyId,
                                                 @RequestBody CompanyDTO companyDTO) {
        var company = companyService.updateCompany(companyId, companyDTO);
        return ResponseEntity.ok(company);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @DeleteMapping({"/company/{companyId}"})
    public String deleteCompany(@PathVariable UUID companyId) {
        companyService.deleteCompany(companyId);
        return "Company deleted successfully";
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @PostMapping({"/equipment"})
    public ResponseEntity<String> registerEquipment(@RequestBody EquipmentDTO equipmentDTO) {
        var equipment = equipmentService.createEquipment(equipmentDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(equipment);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/equipment"})
    public ResponseEntity<Page<EquipmentsDTO>> getAllEquipment(
            @PageableDefault(page = 0,
                    size = 20,
                    sort = "serialNumber")Pageable pageable){
        var equipment = equipmentService.getAllEquipment(pageable);
        return ResponseEntity.ok(equipment);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/equipment/{equipmentId}"})
    public ResponseEntity<Optional<EquipmentsDTO>> getEquipmentById(@PathVariable UUID equipmentId) {
        var equipment = equipmentService.getEquipmentById(equipmentId);
        return ResponseEntity.ok(equipment);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/equipment/serialNumber/{serialNumber}"})
    public ResponseEntity<Optional<EquipmentsDTO>> getEquipmentBySerialNumber(@PathVariable String serialNumber) {
        var equipment = equipmentService.getEquipmentBySerialNumber(serialNumber);
        return ResponseEntity.ok(equipment);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @PutMapping({"/equipment/{equipmentId}"})
    public ResponseEntity<Optional<Equipment>> updateEquipment(@PathVariable UUID equipmentId,
                                                               @RequestBody EquipmentDTO equipmentDTO) {
        var equipment = equipmentService.updateEquipment(equipmentId, equipmentDTO);
        return ResponseEntity.ok(equipment);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @DeleteMapping({"/equipment/{equipmentId}"})
    public String deleteEquipment(@PathVariable UUID equipmentId) {
        equipmentService.deleteEquipment(equipmentId);
        return "Equipment deleted successfully";
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @PostMapping({"/venue"})
    public ResponseEntity<String> registerVenue(@RequestBody VenueDTO venueDTO) {
        var venue = venueService.createVenue(venueDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(venue);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/venue"})
    public ResponseEntity<Page<VenuesDTO>> getAllVenue(
            @PageableDefault(page = 0,
                    size = 20,
                    sort = "name")Pageable pageable){
        var venue = venueService.getAllVenues(pageable);
        return ResponseEntity.ok(venue);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/venue/{venueId}"})
    public ResponseEntity<Optional<VenuesDTO>> getVenueById(@PathVariable UUID venueId) {
        var venue = venueService.getVenueById(venueId);
        return ResponseEntity.ok(venue);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @PutMapping({"/venue/{venueId}"})
    public ResponseEntity<String> updateVenue(@PathVariable UUID venueId,
                                                           @RequestBody VenueDTO venueDTO) {
        var venue = venueService.updateVenue(venueId, venueDTO);
        return ResponseEntity.ok(venue);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @DeleteMapping({"/venue/{venueId}"})
    public String deleteVenue(@PathVariable UUID venueId) {
        venueService.deleteVenue(venueId);
        return "Venue deleted successfully";
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @PostMapping({"/accessibility"})
    public ResponseEntity<Accessibility> createAccessibility(@RequestBody AccessibilityDTO accessibilityDTO) {
        var accessibility = accessibilityService.createAccessibility(accessibilityDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(accessibility);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/accessibility"})
    public ResponseEntity<List<Accessibility>> getAllAccessibility() {
        var accessibility = accessibilityService.getAllAccessibility();
        return ResponseEntity.ok(accessibility);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @GetMapping({"/accessibility/{accessibilityId}"})
    public ResponseEntity<Optional<Accessibility>> getAccessibilityById(@PathVariable UUID accessibilityId) {
        var accessibility = accessibilityService.getAccessibilityById(accessibilityId);
        return ResponseEntity.ok(accessibility);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @PutMapping({"/accessibility/{accessibilityId}"})
    public ResponseEntity<Accessibility> updateAccessibility(@PathVariable UUID accessibilityId,
                                                             @RequestBody AccessibilityDTO accessibilityDTO) {
        var accessibility = accessibilityService.updateAccessibility(accessibilityId, accessibilityDTO);
        return ResponseEntity.ok(accessibility);
    }

    @PreAuthorize("hasAnyRole('ADMIN')")
    @DeleteMapping({"/accessibility/{accessibilityId}"})
    public ResponseEntity<Accessibility> deleteAccessibility(UUID accessibilityId) {
        var accessibility = accessibilityService.deleteAccessibility(accessibilityId);
        return ResponseEntity.ok(accessibility);
    }
}