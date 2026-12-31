import {ArrowUpRight} from "lucide-react";

function Footer() {
    return (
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
    )
}

export default Footer;