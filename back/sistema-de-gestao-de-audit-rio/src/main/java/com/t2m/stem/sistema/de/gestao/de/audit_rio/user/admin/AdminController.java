package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.admin;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility.service.AccessibilityService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service.CompanyService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.service.EquipmentService;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service.VenueService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin")
@AllArgsConstructor
public class AdminController {
    private AdminService adminService;
    private CompanyService companyService;
    private EquipmentService equipmentService;
    private VenueService venueService;
    private AccessibilityService accessibilityService;

//    @PreAuthorize("hasRole('ADMIN')")
//    @PostMapping({"/{managerId}"})
//    public ResponseEntity<String> promoteToManager(@PathVariable UUID managerId) {
//        var manager = adminService.promoteToManager(managerId);
//        return ResponseEntity.ok(manager);
//    }

//    @PreAuthorize("hasRole('ADMIN')")
//    @PostMapping({"/user"})
//    public ResponseEntity<String> adminCreateUser(@Valid @RequestBody UserDTO userDTO) {
//        var user = adminService.adminCreateUser(userDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(user);
//    }

//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/users"})
//    public ResponseEntity<Page<UsersDTO>> getAllUsers(
//            @PageableDefault(
//                    size = 20,
//                    sort = {"company.name"},
//                    direction = Sort.Direction.ASC)Pageable pageable
//            ) {
//        var users = userService.getAllUsers(pageable);
//        return ResponseEntity.ok(users);
//    }

//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/user/{userId}"})
//    public ResponseEntity<UsersDTO> getUserById(@PathVariable UUID userId) {
//        var user = userService.getUserById(userId);
//        return ResponseEntity.ok(user);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/user/username/{username}"})
//    public ResponseEntity<List<UsersDTO>> getUserByUsername(@PathVariable String username) {
//        var user = userService.getUserByUsername(username);
//        return ResponseEntity.ok(user);
//    }

//    @PreAuthorize("hasRole('ADMIN')")
//    @PostMapping({"/company"})
//    public ResponseEntity<String> createCompany(@Valid @RequestBody CompanyDTO companyDTO) {
//        var company = companyService.createCompany(companyDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(company);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/company"})
//    public ResponseEntity<Page<CompaniesDTO>> getAllCompany(
//            @PageableDefault(
//                    size = 20,
//                    sort = "name")Pageable pageable){
//        var companies = companyService.getAllCompanies(pageable);
//        return ResponseEntity.ok(companies);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/company/{companyId}"})
//    public ResponseEntity<Optional<CompaniesDTO>> getCompanyById(@PathVariable UUID companyId) {
//        var company = companyService.getCompanyById(companyId);
//        return ResponseEntity.ok(company);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/company/name/{name}"})
//    public ResponseEntity<Optional<List<CompanyDTO>>> getCompanyByName(@PathVariable String name) {
//        var company = companyService.getCompanyByName(name);
//        return ResponseEntity.ok(company);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @PutMapping("/company/{companyId}")
//    public ResponseEntity<Company> updateCompany(
//            @PathVariable UUID companyId,
//            @Valid @RequestBody CompanyDTO companyDTO
//    ) {
//        Company company = companyService.updateCompany(companyId, companyDTO);
//        return ResponseEntity.ok(company);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @DeleteMapping({"/company/{companyId}"})
//    public String deleteCompany(@PathVariable UUID companyId) {
//        companyService.deleteCompany(companyId);
//        return "Company deleted successfully";
//    }

//    @PreAuthorize("hasRole('ADMIN')")
//    @PostMapping({"/equipment"})
//    public ResponseEntity<String> registerEquipment(@Valid @RequestBody EquipmentDTO equipmentDTO) {
//        var equipment = equipmentService.createEquipment(equipmentDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(equipment);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/equipment"})
//    public ResponseEntity<Page<EquipmentsDTO>> getAllEquipment(
//            @PageableDefault(
//                    size = 20,
//                    sort = "serialNumber")Pageable pageable){
//        var equipment = equipmentService.getAllEquipment(pageable);
//        return ResponseEntity.ok(equipment);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/equipment/{equipmentId}"})
//    public ResponseEntity<Optional<EquipmentsDTO>> getEquipmentById(@PathVariable UUID equipmentId) {
//        var equipment = equipmentService.getEquipmentById(equipmentId);
//        return ResponseEntity.ok(equipment);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/equipment/serialNumber/{serialNumber}"})
//    public ResponseEntity<Optional<EquipmentsDTO>> getEquipmentBySerialNumber(@PathVariable String serialNumber) {
//        var equipment = equipmentService.getEquipmentBySerialNumber(serialNumber);
//        return ResponseEntity.ok(equipment);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @PutMapping({"/equipment/{equipmentId}"})
//    public ResponseEntity<Optional<Equipment>> updateEquipment(@Valid @PathVariable UUID equipmentId,
//                                                               @RequestBody EquipmentDTO equipmentDTO) {
//        var equipment = equipmentService.updateEquipment(equipmentId, equipmentDTO);
//        return ResponseEntity.ok(equipment);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @DeleteMapping({"/equipment/{equipmentId}"})
//    public String deleteEquipment(@PathVariable UUID equipmentId) {
//        equipmentService.deleteEquipment(equipmentId);
//        return "Equipment deleted successfully";
//    }

//    @PreAuthorize("hasRole('ADMIN')")
//    @PostMapping({"/venue"})
//    public ResponseEntity<String> registerVenue(@Valid @RequestBody VenueDTO venueDTO) {
//        var venue = venueService.createVenue(venueDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(venue);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/venue"})
//    public ResponseEntity<Page<VenuesDTO>> getAllVenue(
//            @PageableDefault(
//                    size = 20,
//                    sort = "name")Pageable pageable){
//        var venue = venueService.getAllVenues(pageable);
//        return ResponseEntity.ok(venue);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/venue/{venueId}"})
//    public ResponseEntity<Optional<VenuesDTO>> getVenueById(@PathVariable UUID venueId) {
//        var venue = venueService.getVenueById(venueId);
//        return ResponseEntity.ok(venue);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @PutMapping({"/venue/{venueId}"})
//    public ResponseEntity<String> updateVenue(@Valid @PathVariable UUID venueId,
//                                                           @RequestBody VenueDTO venueDTO) {
//        var venue = venueService.updateVenue(venueId, venueDTO);
//        return ResponseEntity.ok(venue);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @DeleteMapping({"/venue/{venueId}"})
//    public String deleteVenue(@PathVariable UUID venueId) {
//        venueService.deleteVenue(venueId);
//        return "Venue deleted successfully";
//    }

//    @PreAuthorize("hasRole('ADMIN')")
//    @PostMapping({"/accessibility"})
//    public ResponseEntity<Accessibility> createAccessibility(@Valid @RequestBody AccessibilityDTO accessibilityDTO) {
//        var accessibility = accessibilityService.createAccessibility(accessibilityDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(accessibility);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/accessibility"})
//    public ResponseEntity<List<Accessibility>> getAllAccessibility() {
//        var accessibility = accessibilityService.getAllAccessibility();
//        return ResponseEntity.ok(accessibility);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @GetMapping({"/accessibility/{accessibilityId}"})
//    public ResponseEntity<Optional<Accessibility>> getAccessibilityById(@PathVariable UUID accessibilityId) {
//        var accessibility = accessibilityService.getAccessibilityById(accessibilityId);
//        return ResponseEntity.ok(accessibility);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @PutMapping({"/accessibility/{accessibilityId}"})
//    public ResponseEntity<Accessibility> updateAccessibility(@Valid @PathVariable UUID accessibilityId,
//                                                             @RequestBody AccessibilityDTO accessibilityDTO) {
//        var accessibility = accessibilityService.updateAccessibility(accessibilityId, accessibilityDTO);
//        return ResponseEntity.ok(accessibility);
//    }
//
//    @PreAuthorize("hasRole('ADMIN')")
//    @DeleteMapping({"/accessibility/{accessibilityId}"})
//    public ResponseEntity<Accessibility> deleteAccessibility(UUID accessibilityId) {
//        var accessibility = accessibilityService.deleteAccessibility(accessibilityId);
//        return ResponseEntity.ok(accessibility);
//    }
}