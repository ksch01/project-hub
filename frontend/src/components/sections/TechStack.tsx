
function TechStack() {
    return (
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
    )
}

export default TechStack