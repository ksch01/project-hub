import {ArrowUpRight} from "lucide-react"
import {Link} from "react-router"
import DashboardPreview from "./DashboardPreview.tsx"

function Hero() {
    return (
        <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:py-32">
            <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    A smarter way to stay organized
                </div>

                <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
                    Your projects.
                    <span className="block text-primary">One central hub.</span>
                </h1>

                <p className="mt-6 max-w-lg text-lg leading-relaxed text-text-secondary">
                    Project Hub helps you organize projects, manage tasks and keep
                    track of your progress — all in one lightweight workspace.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                    <a
                        href="https://github.com/ksch01/project-hub"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
                    >
                        Explore on GitHub <ArrowUpRight size={18} className="text-white inline" />
                    </a>
                    <Link
                        to="/app"
                        className="rounded-lg border border-border px-6 py-3 font-semibold transition-colors hover:bg-surface-secondary"
                    >
                        Get started
                    </Link>
                </div>

                <p className="mt-8 text-sm text-text-secondary">
                    Built with Java · Spring Boot · React · PostgreSQL
                </p>
            </div>

            <DashboardPreview />
        </section>
    )
}

export default Hero