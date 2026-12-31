import {FolderKanban, ListTodo, ChartNoAxesCombined} from 'lucide-react'

const features = [
    {
        icon: FolderKanban,
        title: 'Project Management',
        description: 'Keep all your projects organized and get a clear overview of your progress.',
    },
    {
        icon: ListTodo,
        title: 'Task Tracking',
        description: 'Break projects into manageable tasks and keep track of what needs to be done.',
    },
    {
        icon: ChartNoAxesCombined,
        title: 'Progress Overview',
        description: 'See your progress at a glance and stay focused on what matters.',
    },
]

function Features() {
    return (
        <section id="features" className="scroll-mt-8 border-t border-border bg-surface-secondary px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto mb-14 max-w-2xl text-center">
                    <p className="font-semibold text-primary">FEATURES</p>
                    <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                        Everything in one place.
                    </h2>
                    <p className="mt-4 text-text-secondary">
                        A simple and focused workspace to bring structure to your work.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {features.map((feature) => (
                        <div
                            key={feature.title}
                            className="rounded-2xl border border-border bg-surface p-7 transition-all duration-200 hover:-translate-y-1 hover:border-primary/50"
                        >
                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                                <feature.icon
                                    size={28}
                                    strokeWidth={1.8}
                                    className="text-primary"
                                />
                            </div>
                            <h3 className="text-xl font-semibold">{feature.title}</h3>
                            <p className="mt-3 leading-relaxed text-text-secondary">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Features