
import { useState } from "react";
import { useNavigate } from "react-router";
import {
    ListTodo,
    Plus,
    Search,
    MoreHorizontal,
    CalendarDays,
    Flag,
    Circle,
    CheckCircle2,
    FolderKanban,
} from "lucide-react";

import AppSidebar from "../components/AppSidebar";
import AppHeader from "../components/AppHeader";

type TaskStatus = "All" | "To Do" | "In Progress" | "Completed";
type TaskPriority = "Low" | "Medium" | "High";

interface Task {
    id: number;
    title: string;
    description: string;
    status: Exclude<TaskStatus, "All">;
    priority: TaskPriority;
    project: string;
    dueDate: string;
}

const initialTasks: Task[] = [
    {
        id: 1,
        title: "Design Homepage Layout",
        description: "Create the new homepage layout and establish the visual design direction.",
        status: "In Progress",
        priority: "High",
        project: "Website Redesign",
        dueDate: "Jan 05, 2027",
    },
    {
        id: 2,
        title: "Implement User Authentication",
        description: "Set up secure login, registration and password recovery functionality.",
        status: "To Do",
        priority: "High",
        project: "Mobile Application",
        dueDate: "Jan 08, 2027",
    },
    {
        id: 3,
        title: "Create Dashboard Components",
        description: "Build reusable dashboard components for displaying project statistics.",
        status: "In Progress",
        priority: "Medium",
        project: "Dashboard Development",
        dueDate: "Jan 10, 2027",
    },
    {
        id: 4,
        title: "Review Marketing Strategy",
        description: "Review the campaign strategy and finalize the marketing objectives.",
        status: "Completed",
        priority: "Medium",
        project: "Marketing Campaign",
        dueDate: "Dec 20, 2026",
    },
    {
        id: 5,
        title: "Integrate Payment API",
        description: "Connect the payment provider and implement transaction handling.",
        status: "To Do",
        priority: "High",
        project: "Mobile Application",
        dueDate: "Jan 15, 2027",
    },
    {
        id: 6,
        title: "Write API Documentation",
        description: "Document the available endpoints and provide integration examples.",
        status: "Completed",
        priority: "Low",
        project: "API Integration",
        dueDate: "Dec 28, 2026",
    },
    {
        id: 7,
        title: "Optimize Website Performance",
        description: "Improve loading times and optimize images and frontend assets.",
        status: "In Progress",
        priority: "Medium",
        project: "Website Redesign",
        dueDate: "Jan 18, 2027",
    },
    {
        id: 8,
        title: "Prepare Project Presentation",
        description: "Create a presentation covering milestones, progress and next steps.",
        status: "To Do",
        priority: "Low",
        project: "Dashboard Development",
        dueDate: "Jan 22, 2027",
    },
];

const statuses: TaskStatus[] = [
    "All",
    "To Do",
    "In Progress",
    "Completed",
];

function Tasks() {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState(initialTasks);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<TaskStatus>("All");

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch =
            task.title.toLowerCase().includes(search.toLowerCase()) ||
            task.description.toLowerCase().includes(search.toLowerCase()) ||
            task.project.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" || task.status === filter;

        return matchesSearch && matchesFilter;
    });

    const toggleTaskStatus = (id: number) => {
        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === id
                    ? {
                        ...task,
                        status:
                            task.status === "Completed"
                                ? "To Do"
                                : "Completed",
                    }
                    : task
            )
        );
    };

    const getPriorityStyle = (priority: TaskPriority) => {
        switch (priority) {
            case "High":
                return "bg-red-500/10 text-red-600";
            case "Medium":
                return "bg-orange-500/10 text-orange-600";
            case "Low":
                return "bg-emerald-500/10 text-emerald-600";
        }
    };

    const getStatusStyle = (status: TaskStatus) => {
        switch (status) {
            case "Completed":
                return "bg-emerald-500/10 text-emerald-600";
            case "In Progress":
                return "bg-blue-500/10 text-blue-600";
            case "To Do":
                return "bg-orange-500/10 text-orange-600";
            default:
                return "";
        }
    };

    return (
        <div className="min-h-screen bg-background text-text-primary">
            <div className="flex min-h-screen">

                <AppSidebar page="Tasks" />

                <main className="min-w-0 flex-1">

                    <AppHeader page="Tasks" />

                    <div className="mx-auto max-w-7xl space-y-8 px-6 py-8 lg:px-10">

                        {/* Page Heading */}
                        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h1 className="text-2xl font-bold">
                                    Tasks
                                </h1>
                                <p className="mt-1 text-sm text-text-secondary">
                                    Manage and track all your tasks.
                                </p>
                            </div>

                            <button
                                onClick={() => navigate("/app/tasks/#new")}
                                className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                            >
                                <Plus size={18} />
                                New Task
                            </button>
                        </section>

                        {/* Statistics */}
                        <section className="grid gap-4 sm:grid-cols-3">
                            {[
                                {
                                    label: "Total Tasks",
                                    value: tasks.length,
                                },
                                {
                                    label: "In Progress",
                                    value: tasks.filter(
                                        (task) => task.status === "In Progress"
                                    ).length,
                                },
                                {
                                    label: "Completed",
                                    value: tasks.filter(
                                        (task) => task.status === "Completed"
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
                                    placeholder="Search tasks..."
                                    className="w-full rounded-lg border border-border bg-surface py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary"
                                />
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {statuses.map((status) => (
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

                        {/* Task List */}
                        <section>

                            <div className="mb-4">
                                <h2 className="text-lg font-semibold">
                                    All Tasks
                                </h2>
                                <p className="mt-1 text-sm text-text-secondary">
                                    {filteredTasks.length} tasks found
                                </p>
                            </div>

                            <div className="grid gap-4 lg:grid-cols-2">

                                {filteredTasks.map((task) => (
                                    <div
                                        key={task.id}
                                        onClick={() =>
                                            navigate(`/app/tasks/#${task.id}`)
                                        }
                                        className="cursor-pointer rounded-xl border border-border bg-surface p-5 transition hover:border-primary/50"
                                    >
                                        {/* Task Header */}
                                        <div className="flex items-start justify-between gap-4">

                                            <div className="flex min-w-0 items-start gap-3">

                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        toggleTaskStatus(task.id);
                                                    }}
                                                    title={
                                                        task.status === "Completed"
                                                            ? "Mark as incomplete"
                                                            : "Mark as completed"
                                                    }
                                                    className="mt-0.5 shrink-0 text-text-secondary transition hover:text-primary"
                                                >
                                                    {task.status === "Completed" ? (
                                                        <CheckCircle2
                                                            size={22}
                                                            className="text-emerald-500"
                                                        />
                                                    ) : (
                                                        <Circle size={22} />
                                                    )}
                                                </button>

                                                <div className="min-w-0">
                                                    <h3
                                                        className={`font-semibold ${
                                                            task.status === "Completed"
                                                                ? "text-text-secondary line-through"
                                                                : ""
                                                        }`}
                                                    >
                                                        {task.title}
                                                    </h3>

                                                    <p className="mt-1 text-xs text-text-secondary">
                                                        Task #{task.id}
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/app/tasks/#${task.id}`);
                                                }}
                                                className="rounded-lg p-1 text-text-secondary transition hover:bg-surface-secondary hover:text-text-primary"
                                                title="View task"
                                            >
                                                <MoreHorizontal size={20} />
                                            </button>
                                        </div>

                                        {/* Description */}
                                        <p className="mt-4 line-clamp-2 text-sm text-text-secondary">
                                            {task.description}
                                        </p>

                                        {/* Project */}
                                        <div className="mt-4 flex items-center gap-2 text-xs text-text-secondary">
                                            <FolderKanban size={15} />
                                            <span>{task.project}</span>
                                        </div>

                                        {/* Footer */}
                                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">

                                            <div className="flex flex-wrap items-center gap-2">

                                                <span
                                                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(task.status)}`}
                                                >
                                                    {task.status}
                                                </span>

                                                <span
                                                    className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${getPriorityStyle(task.priority)}`}
                                                >
                                                    <Flag size={12} />
                                                    {task.priority}
                                                </span>

                                            </div>

                                            <div className="flex items-center gap-2 text-xs text-text-secondary">
                                                <CalendarDays size={14} />
                                                Due {task.dueDate}
                                            </div>

                                        </div>
                                    </div>
                                ))}

                                {/* Empty State */}
                                {filteredTasks.length === 0 && (
                                    <div className="col-span-full rounded-xl border border-border bg-surface p-10 text-center">

                                        <ListTodo
                                            size={32}
                                            className="mx-auto text-text-secondary"
                                        />

                                        <h3 className="mt-3 font-semibold">
                                            No tasks found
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

export default Tasks;
