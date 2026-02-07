const Experience = () => {
    const experiences = [
        {
            title: 'Full Stack Developer Intern',
            company: 'Upvalue Tech Private Limited',
            location: 'Remote',
            period: 'Jun 2025 - Jul 2025',
            description: [
                'Developed a full-stack platform to analyze investment opportunities across 70+ companies, enabling data-driven comparison and filtering',
                'Built modular, reusable UI components and interactive dashboards using React and Tailwind CSS',
                'Designed and implemented REST APIs and data models using Node.js and MongoDB to efficiently manage financial data and complex filters',
            ],
            tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JavaScript', 'Tailwind CSS'],
            type: 'internship',
        },
        {
            title: 'Teaching Assistant',
            company: 'Introduction to Scripting Languages (ISL)',
            location: 'LNMIIT, Jaipur',
            period: 'Jan 2025 - May 2025',
            description: [
                'Mentored 80+ students in Bash and Python scripting through weekly labs and live debugging',
                'Guided learners in implementing supervised ML models using Python and scikit-learn',
                'Provided hands-on support to improve coding practices and ML fundamentals',
            ],
            tech: ['Python', 'Bash', 'scikit-learn', 'Machine Learning'],
            type: 'academic',
        },
    ];

    return (
        <section id="experience" className="py-16 sm:py-20 lg:py-24 bg-[var(--bg-secondary)]/50">
            <div className="section-container">
                {/* Section Header */}
                <div className="flex items-center gap-4 mb-12 sm:mb-16">
                    <span className="font-mono text-[var(--accent)] text-base sm:text-lg">04.</span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">Experience</h2>
                    <div className="flex-1 h-px bg-[var(--border)]"></div>
                </div>

                {/* Experience List */}
                <div className="space-y-12">
                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className="p-6 sm:p-8 bg-[var(--card-bg)] rounded-xl border border-[var(--border)] card-hover"
                        >
                            {/* Header */}
                            <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                                <div>
                                    <span className={`inline-block font-mono text-xs px-3 py-1 rounded-full mb-3 ${exp.type === 'internship'
                                        ? 'bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30'
                                        : 'bg-[#a78bfa]/10 text-[#a78bfa] border border-[#a78bfa]/30'
                                        }`}>
                                        {exp.type === 'internship' ? 'Internship' : 'Academic Role'}
                                    </span>
                                    <h3 className="text-xl font-bold text-[var(--text-primary)]">{exp.title}</h3>
                                    <p className="font-mono text-[var(--accent)] mt-1">{exp.company}</p>
                                </div>
                                <p className="font-mono text-sm text-[var(--text-muted)]">
                                    {exp.period} • {exp.location}
                                </p>
                            </div>

                            {/* Description */}
                            <ul className="space-y-3 mb-6">
                                {exp.description.map((item, itemIndex) => (
                                    <li key={itemIndex} className="flex items-start gap-3 text-[var(--text-secondary)]">
                                        <span className="text-[var(--accent)] mt-1.5 flex-shrink-0">▹</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-2">
                                {exp.tech.map((tech, techIndex) => (
                                    <span
                                        key={techIndex}
                                        className="font-mono text-xs px-3 py-1.5 bg-[var(--bg-primary)] text-[var(--text-muted)] rounded-lg border border-[var(--border)]"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
