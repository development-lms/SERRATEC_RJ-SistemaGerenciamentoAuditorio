package com.t2m.stem.sistema.de.gestao.de.audit_rio.accessibility;

import com.t2m.stem.sistema.de.gestao.de.audit_rio.venue.Venue;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.OneToMany;

import java.util.List;

public record AccessibilityDTO(
        @Column(name="access_ramp")
        Boolean accessRamp,

        @Column(name="elevator")
        Boolean elevator,

        @Column(name="accessible_bathroom")
        Boolean accessibleBathroom,

        @Column(name="accessible_parking")
        Boolean accessibleParking,

        @Column(name="directional_tactile_flooring")
        Boolean directionalTactileFlooring,

        @Column(name="braille_signage")
        Boolean brailleSignage,

        @Column(name="audio_guidance_system")
        Boolean audioGuidanceSystem,

        @OneToMany(mappedBy = "accessibility", cascade = CascadeType.ALL, orphanRemoval = true)
        List<Venue> venues
) {
}
