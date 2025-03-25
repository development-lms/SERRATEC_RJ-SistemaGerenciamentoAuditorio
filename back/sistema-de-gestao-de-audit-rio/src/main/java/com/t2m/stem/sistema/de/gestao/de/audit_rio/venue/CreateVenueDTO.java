package com.t2m.stem.sistema.de.gestao.de.audit_rio.venue;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateVenueDTO {
    @NotNull(message = "Name cannot be null.")
    private String name;

    @NotNull(message = "Capacity cannot be null.")
    private String capacity;

    @NotNull(message = "Size cannot be null.")
    private String size;

    @NotNull(message = "Image cannot be null.")
    private String image;

    @NotNull(message = "Parking cannot be null.")
    private Boolean parking;

    @NotNull(message = "Accessibility cannot be null.")
    private  String accessibility;
}
