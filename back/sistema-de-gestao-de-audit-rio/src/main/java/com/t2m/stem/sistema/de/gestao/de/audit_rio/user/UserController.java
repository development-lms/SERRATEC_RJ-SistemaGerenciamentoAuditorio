package com.t2m.stem.sistema.de.gestao.de.audit_rio.user;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.repository.UserRegistrationRequestRepository;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@AllArgsConstructor
public class UserController {
    private UserRegistrationRequestRepository userRegistrationRequestRepository;

//    @PostMapping
//    public ResponseEntity<String> userRegistrationRequest(@RequestBody UserRegistrationRequestDTO userRegistrationRequestDTO) {
//        var user = userService.userRegistrationRequest(userRegistrationRequestDTO);
//        return ResponseEntity.status(HttpStatus.CREATED).body(user);
//    }
}
