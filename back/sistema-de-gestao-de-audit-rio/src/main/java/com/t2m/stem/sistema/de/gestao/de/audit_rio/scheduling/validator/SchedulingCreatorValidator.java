package com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.validator;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.Company;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.CompanyHoursQuota;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.model.MonthlyUsageCompanyHours;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.CompanyHoursQuotaRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.company.repository.MonthlyUsageCompanyHoursRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.SchedulingRegisterRequest;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.model.dto.SchedulingRegisterRequestDTO;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.scheduling.repository.SchedulingRegisterRequestRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.model.User;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.user.validator.UserValidator;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.OpeningHours;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.SubVenue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.Venue;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.model.enums.VenueType;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.repository.OpeningHoursRepository;
import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.service.VenueService;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class SchedulingCreatorValidator {
    private VenueService venueService;
    private CompanyHoursQuotaRepository companyHoursQuotaRepository;
    private SchedulingRegisterRequestRepository schedulingRegisterRequestRepository;
    private OpeningHoursRepository openingHoursRepository;
    private UserValidator userValidator;
    private MonthlyUsageCompanyHoursRepository monthlyUsageRepository;

    public void validateCompanyIsActive(){
        User user = userValidator.getAuthenticatedUser();

        if (user.getCompany().isDeleted()) {
            throw new IllegalStateException(
                    "This user's company is disabled; new scheduling cannot be created.");
        }
    }

    public void validateStartAt(SchedulingRegisterRequestDTO requestDTO, Venue venue){
        int minAdvanceHours = venue.getMinimumHoursToCancel() != null ? venue.getMinimumHoursToCancel() : 96;
        if (requestDTO.startAt().isBefore(LocalDateTime.now().plusHours(minAdvanceHours))) {
            throw new IllegalArgumentException("Date must be at least " + minAdvanceHours + " hours in the future");
        }
    }

    public void validateStartAtManager(LocalDateTime date){
        if (date.isBefore(LocalDateTime.now())){
            throw new IllegalArgumentException("Date must be in the future");
        }
    }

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
//todo:
//    public void validateOperatingHours(SchedulingRegisterRequestDTO requestDTO, Venue venue) {
//        if (requestDTO.subVenueId() != null && venue.isDivisible()) {
//            SubVenue subVenue = venueService.findSubVenueOrThrow(requestDTO.subVenueId(), venue);
//            validateTimeRange(
//                    requestDTO,
//                    requestDTO.startAt().toLocalTime(),
//                    requestDTO.endAt().toLocalTime(),
//                    subVenue.getOpeningTime(),
//                    subVenue.getClosingTime()
//            );
//
//        }else {
//            validateTimeRange(
//                    requestDTO,
//                    requestDTO.startAt().toLocalTime(),
//                    requestDTO.endAt().toLocalTime(),
//                    venue.getOpeningTime(),
//                    venue.getClosingTime()
//            );
//        }
//    }

    private void validateTimeRange(SchedulingRegisterRequestDTO requestDTO,
                                   LocalTime start,
                                   LocalTime end,
                                   LocalTime opening,
                                   LocalTime closing) {

        if (start.isBefore(opening)) {
            throw new IllegalArgumentException("Start time must be after opening time");
        }
        if (end.isAfter(closing)) {
            throw new IllegalArgumentException("The end time must be before closing time");
        }
        if (requestDTO.startAt().toLocalDate().equals(requestDTO.endAt().toLocalDate())) {
            if (start.isAfter(end)) {
                throw new IllegalArgumentException("End time cannot be before start time");
            }
        }
    }

    private void validateTimeWithinOpeningHours(
            LocalTime start,
            LocalTime end,
            List<OpeningHours> openingHoursForDay
    ) {
        boolean isValid = openingHoursForDay.stream().anyMatch(hours ->
                !start.isBefore(hours.getOpeningTime()) && !end.isAfter(hours.getClosingTime())
        );

        if (!isValid) {
            throw new IllegalArgumentException("The scheduling time is outside the allowed operating hours.");
        }
    }

    public void validateOperatingHours(SchedulingRegisterRequestDTO requestDTO, Venue venue) {
        DayOfWeek day = requestDTO.startAt().getDayOfWeek();
        LocalTime start = requestDTO.startAt().toLocalTime();
        LocalTime end = requestDTO.endAt().toLocalTime();

        List<OpeningHours> openingHoursForDay = openingHoursRepository.findByVenue_VenueIdAndDayOfWeek(venue.getVenueId(), day);

        if (openingHoursForDay.isEmpty()) {
            throw new NotFoundException("No operating hours defined for the selected day.");
        }

        validateTimeWithinOpeningHours(start, end, openingHoursForDay);
    }

    public void validateCompanyQuota(SchedulingRegisterRequestDTO requestDTO, Venue venue, Company company) {
        CompanyHoursQuota quota = companyHoursQuotaRepository.findByCompanyId(company.getCompanyId())
                .orElseThrow(() -> new NotFoundException("Hours quota not found for this company"));

        double newHours = calculateNewScheduleHours(requestDTO, venue);

        LocalDateTime startAt = requestDTO.startAt();
        int month = startAt.getMonthValue();
        int year = startAt.getYear();

        double monthlyUsed = monthlyUsageRepository
                .findByCompanyIdAndYearAndMonth(company.getCompanyId(), year, month)
                .map(MonthlyUsageCompanyHours::getUsedHours)
                .orElse(0.0);

        double totalAllowed = quota.getMonthlyLimitHours() + quota.getAdditionalHoursApproved();

        if (monthlyUsed + newHours > totalAllowed) {
            throw new IllegalArgumentException(
                    String.format("Global limit exceeded. Available: %.2fh (Limit: %.2fh + Extras: %.2fh)",
                            (totalAllowed - monthlyUsed),
                            quota.getMonthlyLimitHours(),
                            quota.getAdditionalHoursApproved())
            );
        }

        validateVenueTypeLimit(
                quota,
                venue.getVenueType(),
                newHours,
                startAt,
                company.getCompanyId()
        );

        saveOrUpdateMonthlyUsage(company.getCompanyId(), year, month, newHours, venue.getVenueType());
    }

    private double calculateNewScheduleHours(SchedulingRegisterRequestDTO dto, Venue venue) {
        if (venue.getVenueType() == VenueType.AUDITORIUM) {
            if (dto.BookingPeriod() == null) {
                throw new IllegalArgumentException("Choose a shift for your auditorium scheduling(morning, afternoon or full time)");
            }
            return dto.BookingPeriod().getDurationInHours();
        }
        Duration duration = Duration.between(dto.startAt(), dto.endAt());
        return duration.toMinutes() / 60.0;
    }

    private void saveOrUpdateMonthlyUsage(UUID companyId, int year, int month, double addedHours, VenueType venueType) {
        MonthlyUsageCompanyHours usage = monthlyUsageRepository
                .findByCompanyIdAndYearAndMonthAndVenueType(companyId, year, month, venueType)
                .orElseGet(() -> {
                    MonthlyUsageCompanyHours newUsage = new MonthlyUsageCompanyHours();
                    newUsage.setCompanyId(companyId);
                    newUsage.setYear(year);
                    newUsage.setMonth(month);
                    newUsage.setVenueType(venueType);
                    newUsage.setUsedHours(0.0);
                    return newUsage;
                });

        usage.setUsedHours(usage.getUsedHours() + addedHours);
        usage.setUpdatedAt(LocalDateTime.now());
        monthlyUsageRepository.save(usage);
    }


    private void validateVenueTypeLimitt(CompanyHoursQuota quota, VenueType venueType, double newHours,
                                        LocalDateTime startAt, UUID companyId) {
        double used = getMonthlyHoursByVenueType(companyId, venueType, startAt);
        double limit;

        switch (venueType) {
            case AUDITORIUM:
                limit = quota.getMaxMonthlyHoursAuditorium();
                break;
            case MEETING_ROOM:
                limit = quota.getMaxMonthlyHoursMeetingRoom();
                break;
            case COWORKING:
                limit = quota.getMaxMonthlyHoursCoworking();
                break;
            default:
                return;
        }
        if (used + newHours > limit) {
            throw new IllegalArgumentException(
                    String.format("%s limit exceeded. Used: %.2fh / %.2fh", venueType.name(), used, limit)
            );
        }
    }

    private void validateVenueTypeLimit(CompanyHoursQuota quota, VenueType venueType, double newHours,
                                        LocalDateTime startAt, UUID companyId) {
        int year = startAt.getYear();
        int month = startAt.getMonthValue();

        double used = monthlyUsageRepository
                .findByCompanyIdAndYearAndMonthAndVenueType(companyId, year, month, venueType)
                .map(MonthlyUsageCompanyHours::getUsedHours)
                .orElse(0.0);

        double maxAllowed = switch (venueType) {
            case AUDITORIUM -> quota.getMaxMonthlyHoursAuditorium();
            case MEETING_ROOM -> quota.getMaxMonthlyHoursMeetingRoom();
            case COWORKING -> quota.getMaxMonthlyHoursCoworking();
        };

        if (used + newHours > maxAllowed) {
            throw new IllegalArgumentException(String.format(
                    "%s limit exceeded. Used: %.2fh / %.2fh",
                    venueType,
                    (used + newHours),
                    maxAllowed
            ));
        }
    }


    private double getMonthlyHoursByVenueType(UUID companyId, VenueType venueType, LocalDateTime referenceDate) {
        LocalDateTime startOfMonth = referenceDate.withDayOfMonth(1).withHour(0).withMinute(0);
        LocalDateTime endOfMonth = startOfMonth.plusMonths(1).minusSeconds(1);

        List<SchedulingRegisterRequest> monthlySchedules = schedulingRegisterRequestRepository
                .findByCompanyIdAndVenueTypeAndDateRange(companyId, venueType, startOfMonth, endOfMonth);

        return monthlySchedules.stream()
                .mapToDouble(this::calculateHours)
                .sum();
    }

    private double calculateHours(SchedulingRegisterRequest scheduling) {
        if (scheduling.getVenue().getVenueType() == VenueType.AUDITORIUM) {
            return scheduling.getBookingPeriod().getDurationInHours(); // Exige que tenha bookPeriod no banco.
        }
        Duration duration = Duration.between(scheduling.getStartAt(), scheduling.getEndAt());
        return duration.toMinutes() / 60.0;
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

            if (conflicts.isPresent()) {
                throw new IllegalArgumentException("Venue already has scheduling in this period");
            }
        }
    }
}