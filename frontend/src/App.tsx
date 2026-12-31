
import { useState } from 'react'

import projectsIcon from './assets/icons/projects.svg'
import tasksIcon from './assets/icons/tasks.svg'
import progressIcon from './assets/icons/progress.svg'

const features = [
  {
    icon: projectsIcon,
    title: 'Project Management',
    description: 'Keep all your projects organized and get a clear overview of your progress.',
  },
  {
    icon: tasksIcon,
    title: 'Task Tracking',
    description: 'Break projects into manageable tasks and keep track of what needs to be done.',
  },
  {
    icon: progressIcon,
    title: 'Progress Overview',
    description: 'See your progress at a glance and stay focused on what matters.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
      <div className="min-h-screen bg-slate-950 text-white">
        {/* Navigation */}
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <a href="#" className="flex items-center gap-2 text-xl font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
            P
          </span>
            Project Hub
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#tech" className="hover:text-white">Tech Stack</a>
          </div>

          <a
              href="https://github.com/ksch01/project-hub"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-800 sm:block"
          >
            View on GitHub ↗
          </a>

          <button
              className="text-2xl md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
          >
            ☰
          </button>
        </nav>

        {menuOpen && (
            <div className="flex flex-col gap-4 border-t border-slate-800 px-6 py-5 text-slate-300 md:hidden">
              <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
              <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a href="#tech" onClick={() => setMenuOpen(false)}>Tech Stack</a>
              <a href="https://github.com/ksch01/project-hub">GitHub ↗</a>
            </div>
        )}

        {/* Hero */}
        <main>
          <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:py-32">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
                <span className="h-2 w-2 rounded-full bg-blue-400" />
                A smarter way to stay organized
              </div>

              <h1 className="max-w-xl text-5xl font-bold leading-tight tracking-tight md:text-6xl">
                Your projects.
                <span className="block text-blue-500">One central hub.</span>
              </h1>

              <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-400">
                Project Hub helps you organize projects, manage tasks and keep
                track of your progress — all in one lightweight workspace.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                    href="https://github.com/ksch01/project-hub"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-500"
                >
                  Explore on GitHub ↗
                </a>
                <a
                    href="#features"
                    className="rounded-lg border border-slate-700 px-6 py-3 font-semibold transition hover:bg-slate-800"
                >
                  Discover features
                </a>
              </div>

              <p className="mt-8 text-sm text-slate-500">
                Built with Java · Spring Boot · PostgreSQL
              </p>
            </div>

            {/* Dashboard Preview */}
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-blue-600/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs text-slate-500">Project Hub</span>
                </div>

                <div className="p-6">
                  <div className="mb-7">
                    <p className="text-sm text-slate-400">Welcome back</p>
                    <h2 className="mt-1 text-2xl font-bold">Your workspace</h2>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-4">
                      <p className="text-sm text-slate-400">Projects</p>
                      <p className="mt-2 text-3xl font-bold">04</p>
                    </div>
                    <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-4">
                      <p className="text-sm text-slate-400">Open Tasks</p>
                      <p className="mt-2 text-3xl font-bold">12</p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="font-semibold">Recent Projects</h3>
                      <span className="text-xs text-blue-400">View all →</span>
                    </div>

                    {[
                      { name: 'Website Redesign', progress: 75, color: 'bg-blue-500' },
                      { name: 'Mobile Application', progress: 45, color: 'bg-purple-500' },
                      { name: 'Project Hub', progress: 90, color: 'bg-green-500' },
                    ].map((project) => (
                        <div key={project.name} className="mb-5">
                          <div className="mb-2 flex justify-between text-sm">
                            <span className="text-slate-300">{project.name}</span>
                            <span className="text-slate-500">{project.progress}%</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-slate-700">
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
          </section>

          {/* Features */}
          <section id="features" className="border-t border-slate-800 bg-slate-900/50 px-6 py-24">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto mb-14 max-w-2xl text-center">
                <p className="font-semibold text-blue-400">FEATURES</p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                  Everything in one place.
                </h2>
                <p className="mt-4 text-slate-400">
                  A simple and focused workspace to bring structure to your work.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {features.map((feature) => (
                    <div
                        key={feature.title}
                        className="rounded-2xl border border-slate-800 bg-slate-900 p-7 transition hover:-translate-y-1 hover:border-blue-500/50"
                    >
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-xl text-blue-400">
                        <img src={feature.icon} alt="Projects" className="h-14 w-14" />
                      </div>
                      <h3 className="text-xl font-semibold">{feature.title}</h3>
                      <p className="mt-3 leading-relaxed text-slate-400">
                        {feature.description}
                      </p>
                    </div>
                ))}
              </div>
            </div>
          </section>

          {/* About */}
          <section id="about" className="mx-auto max-w-7xl px-6 py-24">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div>
                <p className="font-semibold text-blue-400">ABOUT THE PROJECT</p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                  Built to bring clarity to your workflow.
                </h2>
              </div>
              <p className="leading-relaxed text-slate-400">
                Project Hub is a lightweight project and task management
                application built to provide a central place for organizing
                work. The project combines a modern frontend with a
                Java-based backend and a relational database.
              </p>
            </div>
          </section>

          {/* Tech Stack */}
          <section id="tech" className="border-t border-slate-800 bg-slate-900/50 px-6 py-20">
            <div className="mx-auto max-w-7xl text-center">
              <p className="font-semibold text-blue-400">TECH STACK</p>
              <h2 className="mt-3 text-3xl font-bold">
                Built with modern technologies.
              </h2>

              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {['React', 'TypeScript', 'Tailwind CSS', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker'].map((tech) => (
                    <span
                        key={tech}
                        className="rounded-lg border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-medium text-slate-300"
                    >
                  {tech}
                </span>
                ))}
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row">
            <p>© {new Date().getFullYear()} Project Hub</p>
            <a
                href="https://github.com/ksch01/project-hub"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
            >
              GitHub Repository ↗
            </a>
          </footer>
        </main>
      </div>
  )
}

export default App
