const projects = [
    { name: 'Website Redesign', progress: 75, color: 'bg-blue-500' },
    { name: 'Mobile Application', progress: 45, color: 'bg-violet-500' },
    { name: 'Project Hub', progress: 90, color: 'bg-emerald-500' },
]

function DashboardPreview() {
    return (
        <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                    <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-red-400" />
                        <div className="h-3 w-3 rounded-full bg-yellow-400" />
                        <div className="h-3 w-3 rounded-full bg-green-400" />
                    </div>
                    <span className="text-xs text-text-secondary">Project Hub</span>
                </div>

                <div className="p-6">
                    <div className="mb-7">
                        <p className="text-sm text-text-secondary">Welcome back</p>
                        <h2 className="mt-1 text-2xl font-bold">Your workspace</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-xl border border-border bg-surface-secondary p-4">
                            <p className="text-sm text-text-secondary">Projects</p>
                            <p className="mt-2 text-3xl font-bold">04</p>
                        </div>
                        <div className="rounded-xl border border-border bg-surface-secondary p-4">
                            <p className="text-sm text-text-secondary">Open Tasks</p>
                            <p className="mt-2 text-3xl font-bold">12</p>
                        </div>
                    </div>

                    <div className="mt-6">
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="font-semibold">Recent Projects</h3>
                            <span className="text-xs text-primary">View all →</span>
                        </div>

                        {projects.map((project) => (
                            <div key={project.name} className="mb-5">
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-text-primary">{project.name}</span>
                                    <span className="text-text-secondary">{project.progress}%</span>
                                </div>
                                <div className="h-2 overflow-hidden rounded-full bg-border">
                                    <div
                                        className={`h-full rounded-full ${project.color}`}
                                        style={{ width: `${project.progress}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DashboardPreview