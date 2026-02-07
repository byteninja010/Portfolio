const Skills = () => {
    const skillCategories = [
        {
            title: 'Languages',
            icon: '{ }',
            skills: ['JavaScript', 'C++', 'Python', 'C'],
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
            skills: ['MongoDB', 'MySQL', 'Firebase'],
        },
        {
            title: 'Tools & Others',
            icon: '>>',
            skills: ['Git/GitHub', 'WebSocket', 'GCP', 'Gemini API'],
        },
    ];

    return (
        <section id="skills" className="py-16 sm:py-20 lg:py-24 bg-[#111111]/50">
            <div className="section-container">
                {/* Section Header */}
                <div className="flex items-center gap-4 mb-12 sm:mb-16">
                    <span className="font-mono text-[#22d3ee] text-base sm:text-lg">02.</span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#fafafa]">Skills & Expertise</h2>
                    <div className="flex-1 h-px bg-[#27272a]"></div>
                </div>

                {/* Skills Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {skillCategories.map((category, index) => (
                        <div
                            key={index}
                            className="p-6 bg-[#18181b] rounded-xl border border-[#27272a] card-hover"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <span className="font-mono text-[#22d3ee] text-xl">{category.icon}</span>
                                <h3 className="text-lg font-semibold text-[#fafafa]">{category.title}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {category.skills.map((skill, skillIndex) => (
                                    <span
                                        key={skillIndex}
                                        className="font-mono text-xs px-3 py-1.5 bg-[#0a0a0a] text-[#a1a1aa] rounded-lg border border-[#27272a]"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Competitive Programming Stats */}
                <div className="p-8 bg-gradient-to-r from-[#22d3ee]/5 to-[#a78bfa]/5 rounded-xl border border-[#27272a]">
                    <h3 className="font-mono text-[#22d3ee] text-sm mb-8 text-center">// competitive_programming</h3>
                    <div className="grid grid-cols-3 gap-8 sm:gap-12">
                        <div className="text-center">
                            <p className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-[#22d3ee]">1850+</p>
                            <p className="text-[#a1a1aa] text-xs sm:text-sm mt-2">LeetCode Knight</p>
                            <p className="text-[#22d3ee]/70 text-[10px] sm:text-xs mt-1">Top 5% Worldwide</p>
                        </div>
                        <div className="text-center">
                            <p className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-[#a78bfa]">1289</p>
                            <p className="text-[#a1a1aa] text-xs sm:text-sm mt-2">Codeforces Max</p>
                        </div>
                        <div className="text-center">
                            <p className="font-mono text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f472b6]">1000+</p>
                            <p className="text-[#a1a1aa] text-xs sm:text-sm mt-2">Problems Solved</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
