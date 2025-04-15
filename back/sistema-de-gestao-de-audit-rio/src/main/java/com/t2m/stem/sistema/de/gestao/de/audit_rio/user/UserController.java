package com.t2m.stem.sistema.de.gestao.de.audit_rio.user;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.userRegisterRequest.UserRegistrationRequestRepository;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@AllArgsConstructor
public class UserController {
    private UserService userService;
    private UserRegistrationRequestRepository userRegistrationRequestRepository;

    @PostMapping
    public ResponseEntity<String> userRegistration(@RequestBody UserRegistrationRequestDTO userRegistrationRequestDTO) {
        var user = userService.userRegistration(userRegistrationRequestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(user);
    }
}
