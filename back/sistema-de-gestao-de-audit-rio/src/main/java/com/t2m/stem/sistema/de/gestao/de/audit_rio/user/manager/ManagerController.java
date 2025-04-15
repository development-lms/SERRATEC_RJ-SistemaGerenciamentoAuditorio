package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.manager;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequestDTO;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/manager")
@AllArgsConstructor
public class ManagerController {
    private ManagerService managerService;

    @PreAuthorize("hasAnyRole('MANAGER')")
    @PostMapping({"/user/promote/{id}"})
    public ResponseEntity<String> promoteToManager(@PathVariable UUID id) {
        var user = managerService.approvedStatus(id);
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }

    @PreAuthorize("hasAnyRole('MANAGER')")
    @PostMapping({"/user/reject/{id}"})
    public ResponseEntity<String> rejectUser(@PathVariable UUID id, @RequestBody UserRegistrationRequestDTO userRegistrationRequestDTO) {
        var user = managerService.failedStatus(id, userRegistrationRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }



}
