import {ArrowUpRight, Moon, Sun, Menu} from "lucide-react";
import {useEffect, useState} from "react";

type Theme = 'light' | 'dark'

function Nav({links} : {links: {href: string, title: string}[]}) {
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
        <>
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
                <a href="#" className="flex items-center gap-2 text-xl font-bold">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                        P
                    </span>
                    Project Hub
                </a>

                <div className="hidden items-center gap-8 text-sm text-text-secondary md:flex">
                {
                    links.map(link =>
                        <a href={link.href} className="transition-colors hover:text-primary">{link.title}</a>
                    )
                }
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
                    <Menu size={18} className="text-primary"/>
                </button>
            </div>
        </nav>

        {menuOpen && (
            <div className="flex flex-col gap-4 border-t border-border bg-surface px-6 py-5 text-text-secondary md:hidden">
                {
                    links.map(link =>
                        <a href={link.href} onClick={closeMenu}>{link.title}</a>
                    )
                }
                <a href="https://github.com/ksch01/project-hub" target="_blank" rel="noreferrer">
                    GitHub <ArrowUpRight size={18} className="text-primary inline" />
                </a>
            </div>
        )}

        </>
    )
}

export default Nav