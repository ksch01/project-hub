package io.github.ksch01.projecthub.controller;

import io.github.ksch01.projecthub.repository.ProjectRepository;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ProjectController {

    private final ProjectRepository projectRepository;

    public ProjectController(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }
}
