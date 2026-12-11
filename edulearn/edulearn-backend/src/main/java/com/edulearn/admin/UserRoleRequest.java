package com.edulearn.admin;

import com.edulearn.user.Role;
import jakarta.validation.constraints.NotNull;

public class UserRoleRequest {
    @NotNull(message = "Role is required")
    private Role role;

    public UserRoleRequest() {}

    public UserRoleRequest(Role role) {
        this.role = role;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }
}
