const About = () => {
    const highlights = [
        { label: 'CGPA', value: '8.97', suffix: '/10' },
        { label: 'Problems Solved', value: '1500', suffix: '+' },
        { label: 'LeetCode Knight', value: '2000', suffix: '+' },
        { label: 'CF Max Rating', value: '1289', suffix: '' },
    ];

    return (
        <section id="about" className="py-16 sm:py-20 lg:py-24">
            <div className="section-container">
                {/* Section Header */}
                <div className="flex items-center gap-4 mb-12 sm:mb-16">
                    <span className="font-mono text-[var(--accent)] text-base sm:text-lg">01.</span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">About Me</h2>
                    <div className="flex-1 h-px bg-[var(--border)]"></div>
                </div>

                <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
                    {/* Text Content - Takes 3 columns */}
                    <div className="lg:col-span-3 space-y-6">
                        <p className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed">
                            I'm a <span className="text-[var(--accent)]">Computer Science undergraduate</span> at{' '}
                            <span className="text-[var(--text-primary)]">The LNM Institute of Information Technology</span>,
                            passionate about building elegant solutions to complex problems.
                        </p>

                        <p className="text-[var(--text-secondary)] leading-relaxed">
                            My journey in tech started with competitive programming, where I developed a deep understanding
                            of algorithms and data structures. This foundation helps me write efficient, scalable code
                            in my full-stack projects.
                        </p>

                        <p className="text-[var(--text-secondary)] leading-relaxed">
                            I've had the opportunity to work as a{' '}
                            <span className="text-[var(--accent)]">Full Stack Developer Intern</span> at Upvalue Tech,
                            where I built platforms analyzing investment opportunities across 70+ companies.
                            I also served as a <span className="text-[var(--accent)]">Teaching Assistant</span> for
                            Introduction to Scripting Languages, mentoring 80+ students.
                        </p>

                        <p className="text-[var(--text-secondary)] leading-relaxed">
                            Currently, I'm focused on building impactful projects and participating in hackathons.
                            My most recent project <span className="text-[var(--text-primary)]">CodeChronicle</span> is an{' '}
                            <span className="text-[var(--accent)]">AI-powered VS Code extension</span> published on the Marketplace with 1,800+ installs,
                            and I ranked Top 350/60,000+ in an AWS Hackathon.
                        </p>

                        {/* Education */}
                        <div className="mt-8 pt-8 border-t border-[var(--border)]">
                            <h3 className="font-mono text-[var(--accent)] text-sm mb-4">// education</h3>
                            <div>
                                <p className="text-[var(--text-primary)] font-medium">B.Tech in Computer Science & Engineering</p>
                                <p className="text-[var(--text-secondary)] text-sm mt-1">LNM Institute of Information Technology, Jaipur</p>
                                <p className="font-mono text-[var(--text-muted)] text-sm mt-1">2023 - 2027 | CGPA: 8.97/10</p>
                            </div>
                        </div>
                    </div>

                    {/* Stats - Takes 2 columns */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-5">
                            {highlights.map((item, index) => (
                                <div
                                    key={index}
                                    className="p-5 sm:p-6 bg-[var(--card-bg)] rounded-xl border border-[var(--border)] text-center card-hover"
                                >
                                    <p className="font-mono text-2xl sm:text-3xl font-bold text-[var(--accent)]">
                                        {item.value}
                                        <span className="text-base sm:text-lg text-[var(--text-muted)]">{item.suffix}</span>
                                    </p>
                                    <p className="text-[var(--text-secondary)] text-xs sm:text-sm mt-2">{item.label}</p>
                                </div>
                            ))}
                        </div>

                        {/* Department Rank */}
                        <div className="p-6 bg-gradient-to-br from-[#22d3ee]/10 to-[#a78bfa]/10 rounded-xl border border-[var(--border)]">
                            <p className="font-mono text-[var(--accent)] text-sm mb-2">Department Rank</p>
                            <p className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)]">
                                13<span className="text-lg sm:text-xl text-[var(--text-secondary)]">th</span>
                            </p>
                            <p className="text-[var(--text-muted)] text-sm mt-2">out of 250+ students</p>
                        </div>

                        {/* Achievements */}
                        <div className="p-6 bg-[var(--card-bg)] rounded-xl border border-[var(--border)]">
                            <h3 className="font-mono text-[var(--accent)] text-sm mb-4">// achievements</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                                    <span className="text-[var(--accent)] mt-0.5 flex-shrink-0">▹</span>
                                    <span>Top 10 out of 60,000+ teams in Google Gen AI Exchange Hackathon</span>
                                </li>
                                <li className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                                    <span className="text-[var(--accent)] mt-0.5 flex-shrink-0">▹</span>
                                    <span>Top 105 out of 65,000+ teams in GDSC On-Campus Solution Challenge</span>
                                </li>
                                <li className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                                    <span className="text-[var(--accent)] mt-0.5 flex-shrink-0">▹</span>
                                    <span>Top 1.4% global rank (636/45,000+) in LeetCode Weekly Contest 518</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
