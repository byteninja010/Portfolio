// Import project images
import CodeChronicleImg from '../assets/CodeChronicle.png';
import InvestraImg from '../assets/Investra.png';
import ZephyraImg from '../assets/Zephyra.png';
import EduvateImg from '../assets/Eduvate.png';
import CropGenesisImg from '../assets/CropGenesis.png';

const Projects = () => {
    const projects = [
        {
            title: 'CodeChronicle',
            subtitle: 'AI-Powered VS Code Extension',
            description: 'Published VS Code extension on Marketplace, Kiro, and Antigravity reaching 1,800+ installs. Built AWS serverless backend using Lambda, API Gateway, and DynamoDB with Bedrock AI models. Visualized dependency graphs via Cytoscape.js.',
            achievement: 'Ranked Top 350/60,000+ in AWS Hackathon',
            tech: ['React', 'AWS Bedrock', 'Lambda', 'DynamoDB', 'Cytoscape.js', 'VS Code Extension API'],
            links: {
                live: 'https://codechronicle-seven.vercel.app/',
                github: null,
            },
            teamSize: 1,
            image: CodeChronicleImg,
            isLightMode: false,
        },
        {
            title: 'Investra',
            subtitle: 'Multi-Agent AI Investment Advisor',
            description: 'Developed a 6-agent LangGraph workflow with parallel execution for AI portfolio analysis. Built a FastAPI + React app with real-time SSE streaming of live agent progress updates. Integrated ChromaDB RAG, yfinance & Tavily API to generate grounded investment strategies.',
            tech: ['FastAPI', 'LangGraph', 'LangChain', 'React', 'Agentic AI', 'RAG'],
            links: {
                live: 'https://investra.shantanuprojects.in/',
                github: null,
            },
            teamSize: 1,
            image: InvestraImg,
            isLightMode: false,
        },
        {
            title: 'Zephyra',
            subtitle: 'Mental Wellness Platform For Youth',
            description: 'A MERN-based youth mental wellness platform with Gemini-powered AI chat, guided sessions, anonymous login, mood tracking, reflections, and AI-personalized session ambience.',
            achievement: 'Ranked Top 10 out of 60,000+ teams in Google Gen AI Exchange Hackathon',
            tech: ['React.js', 'Node.js', 'MongoDB', 'WebSocket', 'Firebase', 'Gemini AI'],
            links: {
                live: 'https://zephyra.shantanuprojects.in/',
                github: null,
            },
            teamSize: 5,
            image: ZephyraImg,
            isLightMode: false,
        },
        {
            title: 'EduVate',
            subtitle: 'Full-Stack Online Learning Platform',
            description: 'A comprehensive MERN-based EdTech platform with course management, video lectures, progress tracking, wallet-based payments, secure auth with OTP verification, and 15+ RESTful APIs.',
            tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JWT', 'Redux', 'Tailwind CSS'],
            links: {
                live: 'https://eduvate.shantanuprojects.in/',
                github: null,
            },
            teamSize: 1,
            image: EduvateImg,
            isLightMode: true,
        },
        {
            title: 'CropGenesis',
            subtitle: 'AI-Powered Agricultural Assistant',
            description: 'Backend system using FastAPI for crop prediction, plant diagnostics, and multilingual user interaction. Integrated PyTorch ML models and Gemini multimodal APIs.',
            achievement: 'Top 105 globally in Google Solution Challenge 2025 (65,000+ entries)',
            tech: ['FastAPI', 'Python', 'PyTorch', 'Gemini API', 'Machine Learning'],
            links: {
                live: null,
                github: 'https://github.com/dev-spc/CropGenesis',
            },
            teamSize: 4,
            image: CropGenesisImg,
            isLightMode: true,
        },
    ];

    return (
        <section id="projects" className="py-16 sm:py-20 lg:py-24">
            <div className="section-container">
                {/* Section Header */}
                <div className="flex items-center gap-4 mb-12 sm:mb-16">
                    <span className="font-mono text-[var(--accent)] text-base sm:text-lg">03.</span>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">Featured Projects</h2>
                    <div className="flex-1 h-px bg-[var(--border)]"></div>
                </div>

                {/* Projects List */}
                <div className="space-y-12">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            onClick={() => {
                                const link = project.links.live || project.links.github;
                                if (link) window.open(link, '_blank');
                            }}
                            className="group bg-[var(--card-bg)] rounded-xl border border-[var(--border)] hover:border-[var(--accent)]/50 transition-all duration-300 overflow-hidden card-hover cursor-pointer"
                        >
                            {/* Project Image */}
                            {project.image && (
                                <div className={`relative overflow-hidden ${project.isLightMode ? 'bg-gradient-to-b from-[#1a1a1a] to-[#18181b]' : ''}`}>
                                    {/* Dark overlay for light-mode screenshots */}
                                    {project.isLightMode && (
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#18181b] via-transparent to-[#18181b]/30 z-10 pointer-events-none"></div>
                                    )}
                                    <div className="relative h-56 sm:h-72 overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={`${project.title} screenshot`}
                                            className={`w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105 ${project.isLightMode ? 'opacity-90' : ''}`}
                                        />
                                    </div>
                                    {/* Bottom gradient fade */}
                                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#18181b] to-transparent z-10"></div>
                                </div>
                            )}

                            {/* Content */}
                            <div className="p-6 sm:p-8">
                                {/* Header */}
                                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                                            {project.title}
                                        </h3>
                                        <p className="font-mono text-sm text-[#a78bfa] mt-1">{project.subtitle}</p>
                                    </div>
                                    <span className="font-mono text-xs text-[var(--text-muted)] bg-[var(--bg-primary)] px-3 py-1 rounded-full">
                                        Team: {project.teamSize}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="text-[var(--text-secondary)] leading-relaxed mb-5">
                                    {project.description}
                                </p>

                                {/* Achievement */}
                                {project.achievement && (
                                    <div className="flex items-center gap-2 mb-5 p-3 bg-[var(--accent)]/5 rounded-lg border border-[var(--accent)]/20">
                                        <span className="text-[var(--accent)]">★</span>
                                        <span className="text-sm text-[var(--accent)]">{project.achievement}</span>
                                    </div>
                                )}

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tech.map((tech, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className="font-mono text-xs px-3 py-1.5 bg-[var(--bg-primary)] text-[var(--text-muted)] rounded-lg border border-[var(--border)]"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Links */}
                                <div className="flex items-center gap-5">
                                    {project.links.live && (
                                        <a
                                            href={project.links.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="flex items-center gap-2 font-mono text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                            Live Demo
                                        </a>
                                    )}
                                    {project.links.github && (
                                        <a
                                            href={project.links.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="flex items-center gap-2 font-mono text-sm text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
                                        >
                                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                            </svg>
                                            Source Code
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View More */}
                <div className="text-center mt-12">
                    <a
                        href="https://github.com/byteninja010"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-sm px-6 py-3 border border-[var(--border)] text-[var(--text-secondary)] rounded-lg hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all"
                    >
                        View More on GitHub
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
