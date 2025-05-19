package com.t2m.stem.sistema.de.gestao.de.audit_rio.security;

public final class SecurityRoles {
    public static final String ROLE_ADMIN = "ROLE_ADMIN";
    public static final String ROLE_MANAGER = "ROLE_MANAGER";
    public static final String ROLE_COLLABORATOR = "ROLE_COLLABORATOR";

    public static String hasAdminRole() {
        return "hasRole('" + ROLE_ADMIN + "')";
    }

    public static String hasManagerRole() {
        return "hasRole('" + ROLE_MANAGER + "')";
    }

    public static String hasCollaboratorRole() {
        return "hasRole('" + ROLE_COLLABORATOR + "')";
    }

    private SecurityRoles() {
    }
}
