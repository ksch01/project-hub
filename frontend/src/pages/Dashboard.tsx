import {
    FolderKanban,
    CheckCircle2,
    Clock3,
    ListTodo,
    Plus,
    ArrowRight,
    MoreHorizontal,
    CalendarDays,
    LayoutDashboard,
    Settings,
    Users,
    Search,
    Bell,
} from 'lucide-react'

const projects = [
    {
        id: 1,
        name: 'Portfolio Website',
        description: 'Personal portfolio and project showcase',
        progress: 75,
        tasks: '12 / 16',
        status: 'In Progress',
        color: 'bg-blue-500',
    },
    {
        id: 2,
        name: 'Project Hub',
        description: 'Project and task management application',
        progress: 45,
        tasks: '9 / 20',
        status: 'In Progress',
        color: 'bg-violet-500',
    },
    {
        id: 3,
        name: 'Task Management API',
        description: 'REST API with Spring Boot',
        progress: 100,
        tasks: '14 / 14',
        status: 'Completed',
        color: 'bg-emerald-500',
    },
]

const tasks = [
    {
        title: 'Implement user authentication',
        project: 'Project Hub',
        date: 'Today',
        completed: false,
    },
    {
        title: 'Update dashboard layout',
        project: 'Portfolio Website',
        date: 'Tomorrow',
        completed: false,
    },
    {
        title: 'Create API documentation',
        project: 'Task Management API',
        date: 'Jan 04',
        completed: true,
    },
]

function DashboardPage() {
    return (
        <div className="min-h-screen bg-background text-text-primary">
            <div className="flex min-h-screen">

                {/* Sidebar */}
                <aside className="hidden w-64 shrink-0 border-r border-border bg-surface px-5 py-6 md:flex md:flex-col">
                    <div className="mb-10 flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                            <LayoutDashboard size={20} />
                        </div>
                        <span className="text-xl font-bold">Project Hub</span>
                    </div>

                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                        Workspace
                    </p>

                    <nav className="space-y-1">
                        <a href="/app" className="flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2.5 text-sm font-medium text-primary">
                            <LayoutDashboard size={18} />
                            Dashboard
                        </a>
                        <a href="/app/projects" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-secondary hover:bg-surface-secondary hover:text-text-primary">
                            <FolderKanban size={18} />
                            Projects
                        </a>
                        <a href="/app/tasks" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-secondary hover:bg-surface-secondary hover:text-text-primary">
                            <ListTodo size={18} />
                            My Tasks
                        </a>
                        <a href="/app/team" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-secondary hover:bg-surface-secondary hover:text-text-primary">
                            <Users size={18} />
                            Team
                        </a>
                    </nav>

                    <div className="mt-auto">
                        <a href="/app/settings" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-secondary hover:bg-surface-secondary hover:text-text-primary">
                            <Settings size={18} />
                            Settings
                        </a>
                    </div>
                </aside>

                {/* Main content */}
                <main className="min-w-0 flex-1">

                    {/* Header */}
                    <header className="flex h-16 items-center justify-between border-b border-border bg-surface px-6 lg:px-10">
                        <div className="flex items-center gap-2 text-sm text-text-secondary">
                            <span>Workspace</span>
                            <span>/</span>
                            <span className="font-medium text-text-primary">Dashboard</span>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="text-text-secondary hover:text-text-primary">
                                <Search size={19} />
                            </button>
                            <button className="text-text-secondary hover:text-text-primary">
                                <Bell size={19} />
                            </button>
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                                JD
                            </div>
                        </div>
                    </header>

                    <div className="mx-auto max-w-7xl space-y-8 px-6 py-8 lg:px-10">

                        {/* Welcome */}
                        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight">
                                    Good morning, John 👋
                                </h1>
                                <p className="mt-1 text-sm text-text-secondary">
                                    Here's what's happening with your projects today.
                                </p>
                            </div>

                            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover">
                                <Plus size={18} />
                                New Project
                            </button>
                        </section>

                        {/* Statistics */}
                        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                            {[
                                {
                                    label: 'Total Projects',
                                    value: '12',
                                    detail: '3 created this month',
                                    icon: FolderKanban,
                                },
                                {
                                    label: 'Active Projects',
                                    value: '5',
                                    detail: 'Currently in progress',
                                    icon: Clock3,
                                },
                                {
                                    label: 'Completed Tasks',
                                    value: '48',
                                    detail: 'Across all projects',
                                    icon: CheckCircle2,
                                },
                                {
                                    label: 'Pending Tasks',
                                    value: '16',
                                    detail: 'Tasks remaining',
                                    icon: ListTodo,
                                },
                            ].map((stat) => {
                                const Icon = stat.icon

                                return (
                                    <div key={stat.label} className="rounded-xl border border-border bg-surface p-5">
                                        <div className="flex items-center justify-between">
                      <span className="text-sm text-text-secondary">
                        {stat.label}
                      </span>
                                            <Icon size={19} className="text-text-secondary" />
                                        </div>
                                        <p className="mt-4 text-3xl font-bold">{stat.value}</p>
                                        <p className="mt-1 text-xs text-text-secondary">
                                            {stat.detail}
                                        </p>
                                    </div>
                                )
                            })}
                        </section>

                        {/* Projects */}
                        <section>
                            <div className="mb-4 flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-semibold">Recent Projects</h2>
                                    <p className="mt-1 text-sm text-text-secondary">
                                        Keep track of your ongoing work.
                                    </p>
                                </div>
                                <a href="/app/projects" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                                    View all <ArrowRight size={16} />
                                </a>
                            </div>

                            <div className="overflow-hidden rounded-xl border border-border bg-surface">
                                {projects.map((project) => (
                                    <div key={project.id} className="flex flex-col gap-4 border-b border-border p-5 last:border-0 sm:flex-row sm:items-center">
                                        <div className={`h-10 w-10 shrink-0 rounded-lg ${project.color} flex items-center justify-center text-white`}>
                                            <FolderKanban size={20} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-semibold">{project.name}</h3>
                                                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                                    project.status === 'Completed'
                                                        ? 'bg-emerald-500/10 text-emerald-600'
                                                        : 'bg-blue-500/10 text-blue-600'
                                                }`}>
                          {project.status}
                        </span>
                                            </div>
                                            <p className="mt-1 text-sm text-text-secondary">
                                                {project.description}
                                            </p>
                                        </div>

                                        <div className="w-full sm:w-40">
                                            <div className="mb-2 flex justify-between text-xs">
                                                <span className="text-text-secondary">Progress</span>
                                                <span className="font-medium">{project.progress}%</span>
                                            </div>
                                            <div className="h-2 overflow-hidden rounded-full bg-surface-secondary">
                                                <div
                                                    className={`h-full rounded-full ${project.color}`}
                                                    style={{ width: `${project.progress}%` }}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-4 sm:w-24">
                      <span className="text-sm text-text-secondary">
                        {project.tasks} tasks
                      </span>
                                            <button className="text-text-secondary hover:text-text-primary">
                                                <MoreHorizontal size={20} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Tasks */}
                        <section>
                            <div className="mb-4 flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-semibold">Upcoming Tasks</h2>
                                    <p className="mt-1 text-sm text-text-secondary">
                                        Tasks that need your attention.
                                    </p>
                                </div>
                                <a href="/app/tasks" className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                                    View all <ArrowRight size={16} />
                                </a>
                            </div>

                            <div className="rounded-xl border border-border bg-surface">
                                {tasks.map((task) => (
                                    <div key={task.title} className="flex items-center gap-4 border-b border-border p-4 last:border-0">
                                        <div className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                            task.completed
                                                ? 'border-emerald-500 bg-emerald-500 text-white'
                                                : 'border-border'
                                        }`}>
                                            {task.completed && <CheckCircle2 size={15} />}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className={`truncate text-sm font-medium ${
                                                task.completed ? 'text-text-secondary line-through' : ''
                                            }`}>
                                                {task.title}
                                            </p>
                                            <p className="mt-1 text-xs text-text-secondary">
                                                {task.project}
                                            </p>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-2 text-xs text-text-secondary">
                                            <CalendarDays size={14} />
                                            {task.date}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>
                </main>
            </div>
        </div>
    )
}

export default DashboardPage