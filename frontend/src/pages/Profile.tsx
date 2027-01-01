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

function Profile() {
    const navigate = useNavigate();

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
                                    Profile Settings
                                </h1>
                                <p className="mt-1 text-sm text-text-secondary">
                                    Manage your personal account data.
                                </p>
                            </div>

                            <button
                                onClick={() => navigate("/app/projects/#new")}
                                className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
                            >
                                <Plus size={18} />
                                Save
                            </button>
                        </section>

                        {/* Statistics */}

                        {/* Search and Filters */}

                        {/* Project List */}

                    </div>
                </main>
            </div>
        </div>
    );
}

export default Profile;