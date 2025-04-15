package com.t2m.stem.sistema.de.gestao.de.audit_rio.user.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.UserRepository;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@AllArgsConstructor
public class CollaboratorService {
    private UserRepository userRepository;

    @Transactional
    public void createCollaborator(){

    }
}
