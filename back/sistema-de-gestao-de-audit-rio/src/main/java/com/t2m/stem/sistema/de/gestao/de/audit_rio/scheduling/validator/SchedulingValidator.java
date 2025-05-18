package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.validator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.CompanyHoursQuota;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyHoursQuotaRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.enums.SchedulingRequestStatus;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.enums.VenueType;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.SubVenue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service.VenueService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class SchedulingValidator {
    private SchedulingRegisterRequestRepository schedulingRegisterRequestRepository;
    private UserValidator userValidator;
    private VenueService venueService;
    private CompanyRepository companyRepository;
    private CompanyHoursQuotaRepository companyHoursQuotaRepository;

    public void validateForCreate(SchedulingRegisterRequestDTO schedulingRegisterRequestDTO, Venue venue) {
        validateStartAt(schedulingRegisterRequestDTO.startAt());
        validateEndAt(schedulingRegisterRequestDTO.startAt(), schedulingRegisterRequestDTO.endAt());
        validateDate(schedulingRegisterRequestDTO, venue);
        validateOperatingHours(schedulingRegisterRequestDTO, venue);
        validateCompanyQuota(schedulingRegisterRequestDTO, venue, userValidator.getAuthenticatedUser().getCompany());

        if (schedulingRegisterRequestDTO.subVenueId() != null) {
            validateSubVenueAvailability(schedulingRegisterRequestDTO, venue);
        } else {
            validateVenueAvailability(schedulingRegisterRequestDTO, venue);
        }

        User currentUser = userValidator.getAuthenticatedUser();
//        validateCompanyQuota(schedulingRegisterRequestDTO, venue, currentUser.getCompany());
        CompanyHoursQuota quota = companyHoursQuotaRepository.findByCompanyId(schedulingRegisterRequestDTO.companyId())
                .orElseThrow(() -> new NotFoundException("Quota not found"));

        quota.setConsumedHours(quota.getConsumedHours() + calculateNewScheduleHours(schedulingRegisterRequestDTO, venue));
        companyHoursQuotaRepository.save(quota);
    }

    public void validateForUpdate(SchedulingRegisterRequestDTO schedulingRegisterRequestDTO, Venue venue) {
        validateBeforeApproval(schedulingRegisterRequestDTO);
        validateStartAt(schedulingRegisterRequestDTO.startAt());
        validateEndAt(schedulingRegisterRequestDTO.startAt(), schedulingRegisterRequestDTO.endAt());
        validateOperatingHours(schedulingRegisterRequestDTO, venue);

        if (schedulingRegisterRequestDTO.subVenueId() != null) {
            validateSubVenueAvailability(schedulingRegisterRequestDTO, venue);
        } else {
            validateVenueAvailability(schedulingRegisterRequestDTO, venue);
        }
    }

    public void validateForDelete(LocalDateTime startAt) {
        validateCancellationDeadline(startAt);
    }

    public void validateCompanyHours(UUID companyId, int requiredHours) {
        //TODO: Verificar se está funcionando.
        CompanyHoursQuota quota = companyHoursQuotaRepository.findByCompanyId(companyId)
                .orElseThrow(() -> new IllegalArgumentException("Company not found"));

        if (quota.getConsumedHours() + requiredHours > quota.getMonthlyLimitHours() + quota.getAdditionalHoursApproved()) {
            throw new IllegalArgumentException("Limite de horas excedido. Solicite horas adicionais.");
        }
    }

    public void validateVenueAvailability(SchedulingRegisterRequestDTO requestDTO, Venue venue) {
        if (venue.isDivisible()) {
            // Para venues divisíveis, verifica todos sub-venues
            if (!venue.getSubVenues().isEmpty()) {
                boolean hasConflicts = venue.getSubVenues().stream()
                        .anyMatch(subVenue -> !schedulingRegisterRequestRepository
                                .findConflictingSubVenueSchedules(
                                        subVenue,
                                        requestDTO.startAt(),
                                        requestDTO.endAt())
                                .isEmpty());

                if (hasConflicts) {
                    throw new IllegalArgumentException("Venue has sub-venues with conflicts");
                }
            }
        } else {
            Optional<SchedulingRegisterRequest> conflicts = schedulingRegisterRequestRepository
                    .findExactMatchIfNotRejectedOrCancelled(
                            requestDTO.startAt(),
                            requestDTO.endAt(),
                            venue);

            if (!conflicts.isEmpty()) {
                throw new IllegalArgumentException("Venue already has scheduling in this period");
            }
        }
    }

    private boolean isSubVenueOccupied(SubVenue subVenue, LocalDateTime startAt, LocalDateTime endAt) {
        return schedulingRegisterRequestRepository.existsBySubVenueAndOverlappingPeriod(
                subVenue,
                startAt,
                endAt,
                List.of(SchedulingRequestStatus.PENDING, SchedulingRequestStatus.APPROVED)
        );
    }
    public void validateSubVenueAvailability(SchedulingRegisterRequestDTO requestDTO, Venue venue) {
        if (!venue.isDivisible()) {
            throw new IllegalArgumentException("Cannot book sub-venue on non-divisible venue");
        }

        SubVenue subVenue = venue.getSubVenues().stream()
                .filter(sv -> sv.getSubVenueId().equals(requestDTO.subVenueId()))
                .findFirst()
                .orElseThrow(() -> new NotFoundException("SubVenue not found"));

        List<SchedulingRegisterRequest> conflicts = schedulingRegisterRequestRepository
                .findConflictingSubVenueSchedules(
                        subVenue,
                        requestDTO.startAt(),
                        requestDTO.endAt());

        if (!conflicts.isEmpty()) {
            throw new IllegalArgumentException("SubVenue already has scheduling in this period");
        }
    }

    private boolean hasAnySubVenueConflict(Venue venue, LocalDateTime startAt, LocalDateTime endAt) {
        return venue.getSubVenues().stream()
                .anyMatch(subVenue -> isSubVenueOccupied(subVenue, startAt, endAt));
    }

    private boolean isVenueOccupied(Venue venue, LocalDateTime startAt, LocalDateTime endAt) {
        return schedulingRegisterRequestRepository.existsByVenueAndOverlappingPeriod(
                venue,
                startAt,
                endAt,
                List.of(SchedulingRequestStatus.PENDING, SchedulingRequestStatus.APPROVED)
        );
    }

//    public void validateCompanyQuota(SchedulingRegisterRequestDTO requestDTO, Venue venue, Company company){
//        Company getCompany = companyRepository.findById(company.getCompanyId())
//                .orElseThrow(() -> new NotFoundException("Company not found"));
//
//        VenueType venueType = venue.getVenueType();
//
//        LocalDateTime startOfMonth = requestDTO.startAt().withDayOfMonth(1).withHour(0).withMinute(0);
//        LocalDateTime endOfMonth = startOfMonth.withDayOfMonth(startOfMonth.toLocalDate().lengthOfMonth())
//                .withHour(23).withMinute(59);
//
//        //TODO: Salvar esses dados no banco de dados em "Nas classes que se diz company para ter como dado.
//        List<SchedulingRegisterRequest> monthlySchedules = schedulingRegisterRequestRepository.
//                findByCompanyIdAndDateRange(company.getCompanyId(), startOfMonth, endOfMonth);
//
//        int totalHours = 0;
//        int venueTypeHours = 0;
//
//        for (SchedulingRegisterRequest schedulingRegisterRequest : monthlySchedules) {
//            int hours = calculateHours(schedulingRegisterRequest);
//            totalHours += hours;
//
//            if (schedulingRegisterRequest.getVenue().getVenueType() == venueType) {
//                venueTypeHours += hours;
//            }
//        }
//
//        int newScheduleHours = calculateNewScheduleHours(requestDTO, venue);
//
//        //>20
//        if (totalHours + newScheduleHours > getCompany.getTotalHours()) {
//            throw new IllegalArgumentException("Essa empresa excederá o limite de 20h mensais com esse agendamento.");
//        }
//
//        //TODO: Confirmar com o João essa parte, se vai ter ou não.
//        //> 12
//        if (venueTypeHours + newScheduleHours > getCompany.getVenueTypeHours()) {
//            throw new IllegalArgumentException("Essa empresa excederá o limite de 12h mensais para o tipo de espaço: " + venueType);
//        }
//    }

    public void validateCompanyQuota(SchedulingRegisterRequestDTO requestDTO, Venue venue, Company company) {
        CompanyHoursQuota quota = companyHoursQuotaRepository.findByCompanyId(company.getCompanyId())
                .orElseThrow(() -> new NotFoundException("Hours quota not found for this company"));

        int newHours = calculateNewScheduleHours(requestDTO, venue);

        if (quota.getConsumedHours() + newHours > quota.getMonthlyLimitHours() + quota.getAdditionalHoursApproved()) {
            throw new IllegalArgumentException(
                    String.format("Global limit exceeded. Available: %dh (Limit: %dh + Extras: %dh)",
                            (quota.getMonthlyLimitHours() + quota.getAdditionalHoursApproved() - quota.getConsumedHours()),
                            quota.getMonthlyLimitHours(),
                            quota.getAdditionalHoursApproved())
            );
        }

        if (venue.getVenueType() == VenueType.AUDITORIUM) {
            int auditoriumHoursUsed = getMonthlyHoursByVenueType(company.getCompanyId(), VenueType.AUDITORIUM, requestDTO.startAt());
            if (auditoriumHoursUsed + newHours > 12) {
                throw new IllegalArgumentException(
                        String.format("Auditorium limit exceeded. Used: %dh/12h", auditoriumHoursUsed)
                );
            }
        }
    }

    private int getMonthlyHoursByVenueType(UUID companyId, VenueType venueType, LocalDateTime referenceDate) {
        LocalDateTime startOfMonth = referenceDate.withDayOfMonth(1).withHour(0).withMinute(0);
        LocalDateTime endOfMonth = startOfMonth.plusMonths(1).minusSeconds(1);

        List<SchedulingRegisterRequest> monthlySchedules = schedulingRegisterRequestRepository
                .findByCompanyIdAndVenueTypeAndDateRange(companyId, venueType, startOfMonth, endOfMonth);

        return monthlySchedules.stream()
                .mapToInt(this::calculateHours)
                  .sum();
    }

    private int calculateHours(SchedulingRegisterRequest scheduling) {
        if (scheduling.getVenue().getVenueType() == VenueType.AUDITORIUM) {
            return scheduling.getBookingPeriod().getDurationInHours(); // exige que tenha bookPeriod no banco
        }
        return (int) Duration.between(scheduling.getStartAt(), scheduling.getEndAt()).toHours();
    }

    private int calculateNewScheduleHours(SchedulingRegisterRequestDTO dto, Venue venue) {
        if (venue.getVenueType() == VenueType.AUDITORIUM) {
            if (dto.BookingPeriod() == null) {
                throw new IllegalArgumentException("Choose a shift for your auditorium scheduling(morning, afternoon or full time)");
            }
            return dto.BookingPeriod().getDurationInHours();
        }
        return (int) Duration.between(dto.startAt(), dto.endAt()).toHours();
    }

    //TODO: Melhorar o método.
    private void validateStartAt(LocalDateTime date){
        if (date.isBefore(LocalDateTime.now())){
            throw new IllegalArgumentException("Date must be in the future");
        }
        if (date.isBefore(LocalDateTime.now().plusHours(96))){
            throw new IllegalArgumentException("Date must be at least 96 hours in the future");
        }
    }

    //TODO: Melhorar o método.
    public void validateEndAt(LocalDateTime startAt, LocalDateTime endAt){
        if (endAt.isBefore(LocalDateTime.now())){
            throw new IllegalArgumentException("Date must be in the future");
        }
        if (endAt.isBefore(startAt)){
            throw new IllegalArgumentException("End at date must be greater than start at date");
        }
    }

    public void validateDate(SchedulingRegisterRequestDTO requestDTO, Venue venue) {
        LocalDateTime startAt = requestDTO.startAt();
        int maximumMonths = getMaximumMonths(requestDTO, venue);

        LocalDateTime deadline = LocalDateTime.now()
                .plusMonths(maximumMonths)
                .withHour(23)
                .withMinute(59)
                .withSecond(59);

        if (startAt.isAfter(deadline)) {
            throw new IllegalArgumentException("The deadline for reservations has passed");
        }
    }

    private int getMaximumMonths(SchedulingRegisterRequestDTO requestDTO, Venue venue){
        if (requestDTO.subVenueId() != null) {
            SubVenue subVenue = venueService.findSubVenueOrThrow(requestDTO.subVenueId(), venue);

            return subVenue.getMaximumMonths() != null ?
                    subVenue.getMaximumMonths() :
                    venue.getMaximumMonths();
        }
        return venue.getMaximumMonths();
    }

    //TODO: Testar.
    private void validateOperatingHours(SchedulingRegisterRequestDTO requestDTO, Venue venue) {
        if (requestDTO.subVenueId() != null && venue.isDivisible()) {
            SubVenue subVenue = venueService.findSubVenueOrThrow(requestDTO.subVenueId(), venue);
            validateTimeRange(
                    requestDTO,
                    requestDTO.startAt().toLocalTime(),
                    requestDTO.endAt().toLocalTime(),
                    subVenue.getOpeningTime(),
                    subVenue.getClosingTime()
            );

        }else {
                validateTimeRange(
                        requestDTO,
                        requestDTO.startAt().toLocalTime(),
                        requestDTO.endAt().toLocalTime(),
                        venue.getOpeningTime(),
                        venue.getClosingTime()
                );
            }
        }

    private void validateTimeRange(SchedulingRegisterRequestDTO requestDTO, LocalTime start, LocalTime end, LocalTime opening, LocalTime closing) {

        if (start.isBefore(opening)) {
            throw new IllegalArgumentException("Start time must be after %s");
        }
        if (end.isAfter(closing)) {
            throw new IllegalArgumentException("The end time must be before %s");
        }
        //TODO: Testar.
        if (requestDTO.startAt().toLocalDate().equals(requestDTO.endAt().toLocalDate())) {
            if (start.isAfter(end)) {
                throw new IllegalArgumentException("End time cannot be before start time");
            }
        }
    }

    //Update
    private void validateBeforeApproval(SchedulingRegisterRequestDTO schedulingRegisterRequestDTO){
        if (schedulingRegisterRequestDTO.status() != SchedulingRequestStatus.PENDING){
            throw new IllegalArgumentException("Scheduling request is not pending");
        }
    }

    //Delete
    private void validateCancellationDeadline(LocalDateTime startAt){
        LocalDateTime cancellationDeadline = startAt.minusHours(48);
        if (LocalDateTime.now().isAfter(cancellationDeadline)){
            throw new IllegalArgumentException("Cancellation deadline has passed");
        }
    }
}
