import {FolderKanban, LayoutDashboard, ListTodo, Settings, Users} from "lucide-react";
import { Link } from "react-router";

interface AppSidebarProps {
    page: string;
}

function AppSidebar({ page } : AppSidebarProps) {
    return (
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
                <Link to="/app" className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${page == 'Dashboard' ? "bg-primary/10 font-medium text-primary" : "text-text-secondary hover:bg-surface-secondary hover:text-text-primary"}`}>
                    <LayoutDashboard size={18} />
                    Dashboard
                </Link>
                <Link to="/app/projects" className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${page == 'Projects' ? "bg-primary/10 font-medium text-primary" : "text-text-secondary hover:bg-surface-secondary hover:text-text-primary"}`}>
                    <FolderKanban size={18} />
                    Projects
                </Link>
                <Link to="/app/tasks" className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${page == 'Tasks' ? "bg-primary/10 font-medium text-primary" : "text-text-secondary hover:bg-surface-secondary hover:text-text-primary"}`}>
                    <ListTodo size={18} />
                    My Tasks
                </Link>
                <Link to="/app/team" className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${page == 'Team' ? "bg-primary/10 font-medium text-primary" : "text-text-secondary hover:bg-surface-secondary hover:text-text-primary"}`}>
                    <Users size={18} />
                    Team
                </Link>
            </nav>

            <div className="mt-auto">
                <Link to="/app/#settings" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-secondary hover:bg-surface-secondary hover:text-text-primary">
                    <Settings size={18} />
                    Settings
                </Link>
            </div>
        </aside>
    )
}

export default AppSidebar