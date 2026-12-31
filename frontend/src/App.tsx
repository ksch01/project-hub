
import { useEffect, useState } from 'react'

import {
  FolderKanban,
  ListTodo,
  ChartNoAxesCombined,
  Moon,
  Sun,
  ArrowUpRight
} from 'lucide-react'

type Theme = 'light' | 'dark'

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

const projects = [
  { name: 'Website Redesign', progress: 75, color: 'bg-blue-500' },
  { name: 'Mobile Application', progress: 45, color: 'bg-violet-500' },
  { name: 'Project Hub', progress: 90, color: 'bg-emerald-500' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme')
    return savedTheme === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => current === 'light' ? 'dark' : 'light')
  }

  const closeMenu = () => setMenuOpen(false)

  return (
      <div className="min-h-screen bg-background text-text-primary transition-colors duration-200">

        {/* Navigation */}
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <a href="#" className="flex items-center gap-2 text-xl font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
            P
          </span>
            Project Hub
          </a>

          <div className="hidden items-center gap-8 text-sm text-text-secondary md:flex">
            <a href="#features" className="transition-colors hover:text-primary">Features</a>
            <a href="#about" className="transition-colors hover:text-primary">About</a>
            <a href="#tech" className="transition-colors hover:text-primary">Tech Stack</a>
          </div>

          <div className="flex items-center gap-3">
            <button
                onClick={toggleTheme}
                className="rounded-lg border border-border bg-surface px-3 py-2 text-sm transition-colors hover:bg-surface-secondary"
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                title="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} className="text-primary" /> : <Sun size={20} className="text-primary" />}
            </button>

            <a
                href="https://github.com/ksch01/project-hub"
                target="_blank"
                rel="noreferrer"
                className="hidden rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-surface-secondary sm:block"
            >
              View on GitHub <ArrowUpRight size={18} className="text-primary inline" />
            </a>

            <button
                className="text-2xl md:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation"
                aria-expanded={menuOpen}
            >
              ☰
            </button>
          </div>
        </nav>

        {menuOpen && (
            <div className="flex flex-col gap-4 border-t border-border bg-surface px-6 py-5 text-text-secondary md:hidden">
              <a href="#features" onClick={closeMenu}>Features</a>
              <a href="#about" onClick={closeMenu}>About</a>
              <a href="#tech" onClick={closeMenu}>Tech Stack</a>
              <a href="https://github.com/ksch01/project-hub" target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={18} className="text-primary inline" />
              </a>
            </div>
        )}

        <main>

          {/* Hero */}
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
                  Explore on GitHub <ArrowUpRight size={18} className="text-primary inline" />
                </a>
                <a
                    href="#features"
                    className="rounded-lg border border-border px-6 py-3 font-semibold transition-colors hover:bg-surface-secondary"
                >
                  Get started
                </a>
              </div>

              <p className="mt-8 text-sm text-text-secondary">
                Built with Java · Spring Boot · PostgreSQL
              </p>
            </div>

            {/* Dashboard Preview */}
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
          </section>

          {/* Features */}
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

          {/* About */}
          <section id="about" className="scroll-mt-8 mx-auto max-w-7xl px-6 py-24">
            <div className="grid gap-12 md:grid-cols-2 md:items-center">
              <div>
                <p className="font-semibold text-primary">ABOUT THE PROJECT</p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                  Built to bring clarity to your workflow.
                </h2>
              </div>
              <p className="leading-relaxed text-text-secondary">
                Project Hub is a lightweight project and task management
                application built to provide a central place for organizing
                work. The project combines a modern frontend with a
                Java-based backend and a relational database.
              </p>
            </div>
          </section>

          {/* Tech Stack */}
          <section id="tech" className="scroll-mt-8 border-t border-border bg-surface-secondary px-6 py-20">
            <div className="mx-auto max-w-7xl text-center">
              <p className="font-semibold text-primary">TECH STACK</p>
              <h2 className="mt-3 text-3xl font-bold">
                Built with modern technologies.
              </h2>

              <div className="mt-10 flex flex-wrap justify-center gap-3">
                {['React', 'TypeScript', 'Tailwind CSS', 'Java', 'Spring Boot', 'PostgreSQL', 'Docker'].map((tech) => (
                    <span
                        key={tech}
                        className="cursor-default rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium text-text-secondary"
                    >
                  {tech}
                </span>
                ))}
              </div>
            </div>
          </section>

        </main>

        {/* Footer */}
        <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-text-secondary md:flex-row">
          <p>© {new Date().getFullYear()} Project Hub</p>
          <a
              href="https://github.com/ksch01/project-hub"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-primary"
          >
            GitHub Repository <ArrowUpRight size={18} className="text-primary inline" />
          </a>
        </footer>
      </div>
  )
}

export default App
