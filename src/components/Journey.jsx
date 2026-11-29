import { motion } from "framer-motion";

const Reveal = ({ children, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay }}
    >
        {children}
    </motion.div>
);

const experience = [
    {
        title: "Software Development & AI Trainee",
        period: "2024 – 2026 · TIPS-G Alwar (RNS IT-Solutions)",
        points: [
            "Completed intensive practical training in core web development, version control (Git/GitHub), data structures, and MERN stack engineering.",
            "Collaborated with cross-functional teams under industry experts to build, optimize, and secure client and institutional web applications.",
            "Implemented advanced features including EmailJS integrations, Docker-ready code structures, and Google AI Studio API integrations with RAG architecture.",
        ],
        active: true,
    },
    {
        title: "Open to Internships",
        period: "Sept. 2026 – Present · Actively Seeking",
        points: [
            "Seeking opportunities to contribute to real-world projects, enhance skills, and gain practical experience in software development.",
            "Open to internships in web development, software engineering, and related fields to apply knowledge and learn from industry professionals.",
        ],
        active: true,
    },
];

const education = [
    {
        title: "Senior Secondary Education",
        desc: "12th - Science (PCB)",
        place: "Alwar, Rajasthan",
        period: "Completion: April 2024",
        active: true,
    },
    {
        title: "Higher Education",
        // subtitle: "BCA · Software Development",
        desc: "Bachelor of Computer Applications (BCA)",
        place: "Manipal University Jaipur • 2024 – 2027",
        focus: "Computer Applications, Software Engineering, Database Systems, Data Structures & Algorithms.",
        active: true,
    },
    {
        title: "Master's Degree (Planned)",
        place: "Advancing specialisation in software engineering",
        period: "TBD",
        active: false,
    },
];

export default function Journey() {
    return (
        <section id="journey" className="section">
            <div className="container">
                {/* Heading */}
                <Reveal>
                    <p className="eyebrow">[04] / Journey</p>
                    <h2 className="section-title">Experience &amp; Education.</h2>
                    <span className="v2-accent-line" />
                </Reveal>

                {/* Two-column grid */}
                <div className="mt-14 grid gap-14 md:grid-cols-2">

                    {/* Experience */}
                    <Reveal delay={0.08}>
                        <p className="eyebrow mb-6">Experience</p>
                        <div className="space-y-8">
                            {experience.map((item) => (
                                <div key={item.title} className="flex gap-4">
                                    <div className="flex flex-col items-center gap-2">
                                        <span className={`v2-timeline-dot${item.active ? "" : " dim"}`} />
                                        <span className="flex-1 w-px bg-[#242827]" />
                                    </div>
                                    <div className="pb-6">
                                        <h3 className="font-semibold text-[#e5e7e6] text-[1.4rem]">{item.title}</h3>
                                        <p className="mt-1 text-md text-[#8b9290] font-mono">{item.period}</p>
                                        {item.points && (
                                            <ul className="mt-3 space-y-1 text-[0.95rem] text-[#8b9290] list-disc list-inside">
                                                {item.points.map((pt) => (
                                                    <li key={pt}>{pt}</li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>

                    {/* Education */}
                    <Reveal delay={0.14}>
                        <p className="eyebrow mb-6">Education</p>
                        <div className="space-y-8">
                            {education.map((item, i) => (
                                <div key={item.title} className="flex gap-4">
                                    <div className="flex flex-col items-center gap-2">
                                        <span className={`v2-timeline-dot${item.active ? "" : " dim"}`} />
                                        {i < education.length - 1 && (
                                            <span className="flex-1 w-px bg-[#242827]" />
                                        )}
                                    </div>
                                    <div className="pb-6 leading-[20px]">
                                        <p className="text-[#e5e7e6] font-semibold text-[1.4rem]">{item.title}</p>
                                        <p className="text-[#c7ea18] text-md mt-3">{item.desc}</p>
                                        {item.period && (
                                            <>
                                                <p className="text-[#8b9290] text-[0.75rem] font-mono mt-2">{item.period}</p>
                                                <p className="text-[#8b9290] text-[0.75rem] font-mono">{item.place}</p>
                                            </>
                                        )}
                                        {item.place && !item.period && (
                                            <p className="text-[#8b9290] text-[0.75rem] font-mono mt-2">{item.place}</p>
                                        )}
                                        {item.focus && (
                                            <p className="text-[#8b9290] text-[0.75rem] font-mono">Focus: {item.focus}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
