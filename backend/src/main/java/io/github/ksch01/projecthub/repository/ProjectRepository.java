package io.github.ksch01.projecthub.repository;

import io.github.ksch01.projecthub.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectRepository extends JpaRepository<Project, Long> { }
