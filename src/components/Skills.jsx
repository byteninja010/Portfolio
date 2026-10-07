const Skills = () => {
    const skillCategories = [
        {
            title: 'Languages',
            icon: '{ }',
            skills: ['C++', 'JavaScript', 'TypeScript', 'Python', 'Java', 'C'],
        },
        {
            title: 'Frontend',
            icon: '< />',
            skills: ['React.js', 'Tailwind CSS', 'Redux', 'HTML/CSS'],
        },
        {
            title: 'Backend',
            icon: '[ ]',
            skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'],
        },
        {
            title: 'Database',
            icon: '(db)',
            skills: ['MongoDB', 'MySQL', 'Prisma', 'DynamoDB', 'Firebase'],
        },
        {
            title: 'AI & ML',
            icon: '⚡',
            skills: ['LangChain', 'LangGraph', 'Gemini API', 'RAG'],
        },
        {
            title: 'Tools & Platforms',
            icon: '>>',
            skills: ['Git/GitHub', 'AWS', 'GCP', 'Vercel', 'WebSocket'],
        },
    ];

    return (
        <section id="skills" className="py-16 sm:py-20 lg:py-24 bg-[var(--bg-secondary)]/50">
            <div className="section-container">
                {/* Section Header */}
                <div className="flex items-center gap-4 mb-12 sm:mb-16">
                    <span className="font-mono text-[var(--accent)] text-base sm:text-lg">02.</span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">Skills & Expertise</h2>
                    <div className="flex-1 h-px bg-[var(--border)]"></div>
                </div>

                {/* Skills Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className="p-6 bg-[var(--card-bg)] rounded-xl border border-[var(--border)] card-hover"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <span className="font-mono text-[var(--accent)] text-xl">{category.icon}</span>
                                <h3 className="text-lg font-semibold text-[var(--text-primary)]">{category.title}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, skillIndex) => (
                                    <span
                                        key={skillIndex}
                                        className="font-mono text-xs px-3 py-1.5 bg-[var(--bg-primary)] text-[var(--text-secondary)] rounded-lg border border-[var(--border)]"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Competitive Programming Stats */}
                <div className="p-8 bg-gradient-to-r from-[#22d3ee]/5 to-[#a78bfa]/5 rounded-xl border border-[var(--border)]">
                    <h3 className="font-mono text-[var(--accent)] text-sm mb-8 text-center">// competitive_programming</h3>
                    <div className="grid grid-cols-3 gap-8 sm:gap-12">
                        <div className="text-center">
                            <p className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--accent)]">2000+</p>
                            <p className="text-[var(--text-secondary)] text-xs sm:text-sm mt-2">LeetCode Knight</p>
                            <p className="text-[var(--accent)]/70 text-[10px] sm:text-xs mt-1">Top 3% Worldwide</p>
                        </div>
                        <div className="text-center">
                            <p className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-[#a78bfa]">1289</p>
                            <p className="text-[var(--text-secondary)] text-xs sm:text-sm mt-2">Codeforces Max</p>
                        </div>
                        <div className="text-center">
                            <p className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f472b6]">1500+</p>
                            <p className="text-[var(--text-secondary)] text-xs sm:text-sm mt-2">Problems Solved</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
