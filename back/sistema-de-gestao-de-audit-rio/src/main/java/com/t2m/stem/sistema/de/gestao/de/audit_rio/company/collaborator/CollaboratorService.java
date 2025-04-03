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
    public Collaborator createCollaborator(CollaboratorDTO CollaboratorDTO){
        Collaborator collaborator = new Collaborator();
        collaborator.setName(CollaboratorDTO.name());
        collaborator.setEmail(CollaboratorDTO.email());
        collaborator.setCpf(CollaboratorDTO.cpf());

        return collaboratorRepository.save(collaborator);
    }

    @Transactional
    public Collaborator updateCollaborator(UUID collaboratorId, CollaboratorDTO collaboratorDTO){
        Collaborator collaborator = collaboratorRepository.findById(collaboratorId).orElseThrow();

        //Atualiza os campos se eles forem fornecidos.
        if (collaboratorDTO.name() != null){
            collaborator.setName(collaboratorDTO.name());
        }
        if (collaboratorDTO.email() != null){
            collaborator.setEmail(collaboratorDTO.email());
        }
        if (collaboratorDTO.cpf() != null){
            collaborator.setCpf(collaboratorDTO.cpf());
        }
        //Esses aqui precisa?
        if (collaboratorDTO.companyId() != null){
            Company company = new Company();
            company.setCompanyId(collaboratorDTO.companyId());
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
