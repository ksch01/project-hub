import {Plus} from "lucide-react";

import {useAuth} from "../../context/AuthContext.tsx"

function AppGreeting() {
    const { user } = useAuth()

    return (
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Good morning, {user.name}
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
    )
}

export default AppGreeting