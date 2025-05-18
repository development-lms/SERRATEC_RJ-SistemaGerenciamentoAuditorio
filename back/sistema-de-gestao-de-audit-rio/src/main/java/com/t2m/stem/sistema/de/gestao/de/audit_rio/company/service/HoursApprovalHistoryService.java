package com.t2m.stem.sistema.de.gestao.de.audit_rio.company.service;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.HoursApprovalHistory;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.dto.HoursApprovalResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.HoursApprovalHistoryRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.equipment.model.dto.EquipmentResponseDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@AllArgsConstructor
public class HoursApprovalHistoryService {
    private HoursApprovalHistoryRepository hoursApprovalHistoryRepository;

    public Page<HoursApprovalResponseDTO> getAllHoursApproval(Pageable pageable){
        return hoursApprovalHistoryRepository.findAll(pageable)
                .map(HoursApprovalResponseDTO::from);
    }

    public HoursApprovalResponseDTO getHoursApprovalById(UUID hoursApprovalId){
        return hoursApprovalHistoryRepository.findById(hoursApprovalId)
                .map(HoursApprovalResponseDTO::from)
                .orElseThrow(() -> new NotFoundException("Hours Approval History not found."));
    }
}
