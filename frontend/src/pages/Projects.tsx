import { useState } from "react";
import { useNavigate } from "react-router";
import {
    FolderKanban,
    Plus,
    Search,
    MoreHorizontal,
    CalendarDays,
} from "lucide-react";

import AppSidebar from "../components/AppSidebar";
import AppHeader from "../components/AppHeader";

const projects = [
    {
        id: 1,
        name: "Website Redesign",
        description: "Redesign of the company website and user experience.",
        status: "In Progress",
        progress: 75,
        tasks: 24,
        dueDate: "Jan 20, 2027",
        color: "bg-blue-500",
    },
    {
        id: 2,
        name: "Mobile Application",
        description: "Development of the new mobile application.",
        status: "In Progress",
        progress: 45,
        tasks: 32,
        dueDate: "Feb 15, 2027",
        color: "bg-violet-500",
    },
    {
        id: 3,
        name: "Marketing Campaign",
        description: "Planning and execution of the Q1 marketing campaign.",
        status: "Completed",
        progress: 100,
        tasks: 18,
        dueDate: "Dec 20, 2026",
        color: "bg-emerald-500",
    },
    {
        id: 4,
        name: "Dashboard Development",
        description: "Building the internal project management dashboard.",
        status: "In Progress",
        progress: 30,
        tasks: 16,
        dueDate: "Mar 10, 2027",
        color: "bg-orange-500",
    },
    {
        id: 5,
        name: "API Integration",
        description: "Integrating backend services and authentication.",
        status: "Planning",
        progress: 10,
        tasks: 12,
        dueDate: "Mar 25, 2027",
        color: "bg-pink-500",
    },
];

type ProjectStatus = "All" | "In Progress" | "Planning" | "Completed";

function Projects() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<ProjectStatus>("All");

    const filteredProjects = projects.filter((project) => {
        const matchesSearch =
            project.name.toLowerCase().includes(search.toLowerCase()) ||
            project.description.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || project.status === filter;

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="min-h-screen bg-background text-text-primary">
            <div className="flex min-h-screen">

                <AppSidebar page="Projects" />

                <main className="min-w-0 flex-1">

                    <AppHeader page="Projects" />

                    <div className="mx-auto max-w-7xl space-y-8 px-6 py-8 lg:px-10">

                        {/* Page Heading */}
                        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h1 className="text-2xl font-bold">
                                    Projects
                                </h1>
                                <p className="mt-1 text-sm text-text-secondary">
                                    Manage and track all your projects.
                                </p>
                            </div>

                            <button
                                onClick={() => navigate("/app/projects/#new")}
                                className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                            >
                                <Plus size={18} />
                                New Project
                            </button>
                        </section>

                        {/* Statistics */}
                        <section className="grid gap-4 sm:grid-cols-3">
                            {[
                                {
                                    label: "Total Projects",
                                    value: projects.length,
                                },
                                {
                                    label: "In Progress",
                                    value: projects.filter(
                                        (p) => p.status === "In Progress"
                                    ).length,
                                },
                                {
                                    label: "Completed",
                                    value: projects.filter(
                                        (p) => p.status === "Completed"
                                    ).length,
                                },
                            ].map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-xl border border-border bg-surface p-5"
                                >
                                    <p className="text-sm text-text-secondary">
                                        {stat.label}
                                    </p>
                                    <p className="mt-3 text-3xl font-bold">
                                        {stat.value}
                                    </p>
                                </div>
                            ))}
                        </section>

                        {/* Search and Filters */}
                        <section className="space-y-4">

                            <div className="relative max-w-md">
                                <Search
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
                                />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search projects..."
                                    className="w-full rounded-lg border border-border bg-surface py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary"
                                />
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {(
                                    [
                                        "All",
                                        "In Progress",
                                        "Planning",
                                        "Completed",
                                    ] as ProjectStatus[]
                                ).map((status) => (
                                    <button
                                        key={status}
                                        onClick={() => setFilter(status)}
                                        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                                            filter === status
                                                ? "bg-primary text-white"
                                                : "border border-border bg-surface text-text-secondary hover:text-text-primary"
                                        }`}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* Project List */}
                        <section>
                            <div className="mb-4">
                                <h2 className="text-lg font-semibold">
                                    All Projects
                                </h2>
                                <p className="mt-1 text-sm text-text-secondary">
                                    {filteredProjects.length} projects found
                                </p>
                            </div>

                            <div className="grid gap-4 lg:grid-cols-2">

                                {filteredProjects.map((project) => (
                                    <div
                                        key={project.id}
                                        onClick={() =>
                                            navigate(`/app/projects/#${project.id}`)
                                        }
                                        className="cursor-pointer rounded-xl border border-border bg-surface p-5 transition hover:border-primary/50"
                                    >
                                        <div className="flex items-start justify-between gap-4">

                                            <div className="flex min-w-0 items-center gap-3">
                                                <div
                                                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${project.color} text-white`}
                                                >
                                                    <FolderKanban size={21} />
                                                </div>

                                                <div className="min-w-0">
                                                    <h3 className="truncate font-semibold">
                                                        {project.name}
                                                    </h3>
                                                    <p className="mt-1 text-xs text-text-secondary">
                                                        {project.tasks} tasks
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                }}
                                                className="rounded-lg p-1 text-text-secondary hover:bg-surface-secondary hover:text-text-primary"
                                            >
                                                <MoreHorizontal size={20} />
                                            </button>
                                        </div>

                                        <p className="mt-4 line-clamp-2 text-sm text-text-secondary">
                                            {project.description}
                                        </p>

                                        <div className="mt-5">
                                            <div className="mb-2 flex justify-between text-xs">
                                                <span className="text-text-secondary">
                                                    Progress
                                                </span>
                                                <span className="font-medium">
                                                    {project.progress}%
                                                </span>
                                            </div>

                                            <div className="h-2 overflow-hidden rounded-full bg-surface-secondary">
                                                <div
                                                    className={`h-full rounded-full ${project.color}`}
                                                    style={{
                                                        width: `${project.progress}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">

                                            <span
                                                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                                    project.status === "Completed"
                                                        ? "bg-emerald-500/10 text-emerald-600"
                                                        : project.status === "Planning"
                                                            ? "bg-orange-500/10 text-orange-600"
                                                            : "bg-blue-500/10 text-blue-600"
                                                }`}
                                            >
                                                {project.status}
                                            </span>

                                            <div className="flex items-center gap-2 text-xs text-text-secondary">
                                                <CalendarDays size={14} />
                                                Due {project.dueDate}
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {filteredProjects.length === 0 && (
                                    <div className="col-span-full rounded-xl border border-border bg-surface p-10 text-center">
                                        <FolderKanban
                                            size={32}
                                            className="mx-auto text-text-secondary"
                                        />
                                        <h3 className="mt-3 font-semibold">
                                            No projects found
                                        </h3>
                                        <p className="mt-1 text-sm text-text-secondary">
                                            Try changing your search or filter.
                                        </p>
                                    </div>
                                )}

                            </div>
                        </section>

                    </div>
                </main>
            </div>
        </div>
    );
}

export default Projects;