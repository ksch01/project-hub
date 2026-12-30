package io.github.ksch01.projecthub.entity;

import java.io.Serializable;
import java.util.Objects;

public class MemberId implements Serializable {
    private long user;
    private long project;

    public long getUser() {
        return user;
    }

    public void setUser(long user) {
        this.user = user;
    }

    public long getProject() {
        return project;
    }

    public void setProject(long project) {
        this.project = project;
    }

    @Override
    public int hashCode() {
        return Objects.hash(this.user, this.project);
    }
}
