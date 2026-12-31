
function About() {
    return (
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
    )
}

export default About