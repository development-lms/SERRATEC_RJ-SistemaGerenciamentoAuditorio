package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.enums.BookingPeriod;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.enums.SchedulingRequestStatus;

import java.time.LocalDateTime;
import java.util.UUID;

public record SchedulingRegisterResponseDTO(
        String name,
        String description,
        LocalDateTime startAt,
        LocalDateTime endAt,
        LocalDateTime createdAt,
        UUID companyId,
        UUID venueId,
//        UUID equipmentsId,
        SchedulingRequestStatus status,
        UUID decidedBy,
        LocalDateTime decidedAt,
        String rejectionReason,
        BookingPeriod BookingPeriod,
        LocalDateTime updateAt,
        UUID subVenueId
) {
    public static SchedulingRegisterResponseDTO from(SchedulingRegisterRequest schedulingRegisterRequest){
        return new SchedulingRegisterResponseDTO(
                schedulingRegisterRequest.getName(),
                schedulingRegisterRequest.getDescription(),
                schedulingRegisterRequest.getStartAt(),
                schedulingRegisterRequest.getEndAt(),
                schedulingRegisterRequest.getCreatedAt(),
                schedulingRegisterRequest.getCompany().getCompanyId(),
                schedulingRegisterRequest.getVenue().getVenueId(),
//TODO: Voltar aqui.
//                schedulingRegisterRequest.getgetEquipmentsId(),
                schedulingRegisterRequest.getStatus(),
                schedulingRegisterRequest.getDecidedBy(),
                schedulingRegisterRequest.getDecidedAt(),
                schedulingRegisterRequest.getRejectionReason(),
                schedulingRegisterRequest.getBookingPeriod(),
                schedulingRegisterRequest.getUpdateAt(),
                schedulingRegisterRequest.getSubVenue().getSubVenueId()
        );
    }
}
