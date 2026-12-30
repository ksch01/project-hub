package io.github.ksch01.projecthub.entity;

import jakarta.persistence.*;

import java.util.Objects;

@Entity
@IdClass(MemberId.class)
public class Member {
    @Id
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Id
    @ManyToOne
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

    @Enumerated(EnumType.ORDINAL)
    private MemberRole role;

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Project getProject() {
        return project;
    }

    public void setProject(Project project) {
        this.project = project;
    }

    public MemberRole getRole() {
        return role;
    }

    public void setRole(MemberRole role) {
        this.role = role;
    }

    @Override
    public int hashCode() {
        return Objects.hash(this.user, this.project, this.role);
    }
}
