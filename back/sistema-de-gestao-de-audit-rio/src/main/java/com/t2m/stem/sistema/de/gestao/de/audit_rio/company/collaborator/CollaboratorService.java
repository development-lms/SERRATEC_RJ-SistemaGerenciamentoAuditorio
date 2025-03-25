package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.collaborator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.Company;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class CollaboratorService {
    private CollaboratorRepository collaboratorRepository;

    public List<Collaborator> getAllCollaborators(){
        return collaboratorRepository.findAll();
    }

    public Optional<Collaborator> getCollaboratorById(UUID collaboratorId){
        return Optional.ofNullable(collaboratorRepository.findById(collaboratorId).orElseThrow(() ->
                new NoRegisteredCollaboratorException("Collaborator not found")));
    }

    @Transactional
    public Collaborator createCollaborator(CreateCollaboratorDTO createCollaboratorDTO){
        Collaborator collaborator = new Collaborator();
        collaborator.setName(createCollaboratorDTO.getName());
        collaborator.setEmail(createCollaboratorDTO.getEmail());
        collaborator.setCpf(createCollaboratorDTO.getCpf());

        return collaboratorRepository.save(collaborator);
    }

    @Transactional
    public Collaborator updateCollaborator(UUID collaboratorId, UpdateCollaboratorDTO updateCollaboratorDTO){
        Collaborator collaborator = collaboratorRepository.findById(collaboratorId).orElseThrow();

        //Atualiza os campos se eles forem fornecidos.
        if (updateCollaboratorDTO.getName() != null){
            collaborator.setName(updateCollaboratorDTO.getName());
        }
        if (updateCollaboratorDTO.getEmail() != null){
            collaborator.setEmail(updateCollaboratorDTO.getEmail());
        }
        if (updateCollaboratorDTO.getCpf() != null){
            collaborator.setCpf(updateCollaboratorDTO.getCpf());
        }
        //Esses aqui precisa?
        if (updateCollaboratorDTO.getCompanyId() != null){
            Company company = new Company();
            company.setCompanyId(updateCollaboratorDTO.getCompanyId());
            collaborator.setCompany(company);
        }

        return collaboratorRepository.save(collaborator);
    }

    @Transactional
    public void deleteCollaborator(UUID collaboratorId){
        Optional<Collaborator> collaborator = collaboratorRepository.findById(collaboratorId);

        if(collaborator.isEmpty())
            throw new NoRegisteredCollaboratorException("Collaborator not found");
        collaboratorRepository.deleteById(collaboratorId);
    }
}
