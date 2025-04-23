package com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.errors.NotFoundException;
import jakarta.transaction.Transactional;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class AccessibilityService {
    private AccessibilityRepository accessibilityRepository;

    public List<Accessibility> getAllAccessibility() {
        return accessibilityRepository.findAll();
    }

    public Optional<Accessibility> getAccessibilityById(UUID accessibilityId) {
        return Optional.of(accessibilityRepository.findById(accessibilityId).orElseThrow(() ->
                new NotFoundException("Accessibility not found")));
    }

    @Transactional
    public Accessibility createAccessibility(AccessibilityDTO accessibilityDTO) {
        Accessibility accessibility = new Accessibility();

        accessibility.setAccessRamp(accessibilityDTO.accessRamp());
        accessibility.setElevator(accessibilityDTO.elevator());
        accessibility.setAccessibleBathroom(accessibilityDTO.accessibleBathroom());
        accessibility.setAccessibleParking(accessibilityDTO.accessibleParking());
        accessibility.setDirectionalTactileFlooring(accessibilityDTO.directionalTactileFlooring());
        accessibility.setBrailleSignage(accessibilityDTO.brailleSignage());
        accessibility.setAudioGuidanceSystem(accessibilityDTO.audioGuidanceSystem());

        return accessibilityRepository.save(accessibility);
    }

    @Transactional
    public Accessibility updateAccessibility(UUID accessibilityId ,AccessibilityDTO accessibilityDTO) {
        Accessibility accessibility = accessibilityRepository.findById(accessibilityId).orElseThrow(() ->
                new NotFoundException("Accessibility not found"));

        if (accessibilityDTO.accessRamp() != null) {
            accessibility.setAccessRamp(accessibilityDTO.accessRamp());
        }
        if (accessibilityDTO.elevator() != null) {
            accessibility.setElevator(accessibilityDTO.elevator());
        }
        if (accessibilityDTO.accessibleBathroom() != null) {
            accessibility.setAccessibleBathroom(accessibilityDTO.accessibleBathroom());
        }
        if (accessibilityDTO.accessibleParking() != null) {
            accessibility.setAccessibleParking(accessibilityDTO.accessibleParking());
        }
        if (accessibilityDTO.directionalTactileFlooring() != null) {
            accessibility.setDirectionalTactileFlooring(accessibilityDTO.directionalTactileFlooring());
        }
        if (accessibilityDTO.brailleSignage() != null) {
            accessibility.setBrailleSignage(accessibilityDTO.brailleSignage());
        }
        if (accessibilityDTO.audioGuidanceSystem() != null) {
            accessibility.setAudioGuidanceSystem(accessibilityDTO.audioGuidanceSystem());
        }

        return accessibilityRepository.save(accessibility);
    }

    @Transactional
    public Accessibility deleteAccessibility(UUID accessibilityId) {
        Accessibility accessibility = new Accessibility();

        accessibility.setAccessRamp(false);
        accessibility.setElevator(false);
        accessibility.setAccessibleBathroom(false);
        accessibility.setAccessibleParking(false);
        accessibility.setDirectionalTactileFlooring(false);
        accessibility.setBrailleSignage(false);
        accessibility.setAudioGuidanceSystem(false);

        return accessibilityRepository.save(accessibility);
    }
}
