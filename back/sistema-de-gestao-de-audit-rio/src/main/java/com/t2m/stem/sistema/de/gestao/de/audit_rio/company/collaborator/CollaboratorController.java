package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.collaborator;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping({"/collaborator", "/collabotators"})
@AllArgsConstructor
public class CollaboratorController {
    private CollaboratorService collaboratorService;

    @GetMapping
    public ResponseEntity<List<Collaborator>> getAllCollaborators(){
        List<Collaborator> collaborators = collaboratorService.getAllCollaborators();
        return new ResponseEntity<>(collaborators, HttpStatus.OK) ;
    }

    @GetMapping("/{collaboratorId}")
    public ResponseEntity<Optional<Collaborator>> getCollaboratorById(@PathVariable UUID collaboratorId){
        Optional<Collaborator> collaborator = collaboratorService.getCollaboratorById(collaboratorId);
        return new ResponseEntity<>(collaborator, HttpStatus.OK);
    }

    @PostMapping
    public ResponseEntity<Collaborator> createCollaborator(@RequestBody CreateCollaboratorDTO createCollaboratorDTO){
        Collaborator collaborator = collaboratorService.createCollaborator(createCollaboratorDTO);
        return new ResponseEntity<>(collaborator, HttpStatus.CREATED);
    }

    @PutMapping("/{collaboratorId}")
    public ResponseEntity<Collaborator> updateCollaborator(@PathVariable UUID collaboratorId,
                                                           @RequestBody UpdateCollaboratorDTO updateCollaboratorDTO){
        Collaborator collaborator = collaboratorService.updateCollaborator(collaboratorId, updateCollaboratorDTO);
        return new ResponseEntity<>(collaborator, HttpStatus.OK);
    }

    @DeleteMapping("/{collaboratorId}")
    public ResponseEntity<Void> deleteCollaborator(@PathVariable UUID collaboratorId){
        collaboratorService.deleteCollaborator(collaboratorId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
