const educationData = [
  {
    degree: "B.Tech, Computer Science",
    institution: "KIIT (Kalinga Institute of Industrial Technology)",
    date: "Jan 2023 – Apr 2027",
    score: null,
    icon: "🎓",
    status: "Ongoing"
  },
  {
    degree: "Class XII (CBSE)",
    institution: "L. A. Garden High School",
    date: "2022 – 2023",
    score: "75.6%",
    icon: "📚",
    status: null
  },
  {
    degree: "Class X (CBSE)",
    institution: "Nirja Sahay DAV Public School",
    date: "Apr 2020 – Mar 2021",
    score: "79.8%",
    icon: "🏫",
    status: null
  }
];

const Education = () => {
  return (
    <section id="education" className="relative z-10 w-full min-h-screen py-24 px-4 md:px-20 flex flex-col items-center">
      <div className="w-full max-w-4xl">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="font-mono-custom text-blue-400 text-xs tracking-widest uppercase mb-3">// Education</p>
          <h2 className="section-heading">Academic Journey</h2>
          <div className="divider-glow max-w-xs mx-auto"></div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-blue-500/20 to-transparent md:-translate-x-px"></div>

          <div className="space-y-10">
            {educationData.map((item, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-0 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                {/* Timeline dot with icon */}
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full bg-[#0a0a1a] border-2 border-blue-500/50 text-xl shadow-[0_0_20px_rgba(59,130,246,0.5)] z-10 animate-glow-pulse">
                  {item.icon}
                </div>

                {/* Spacer for the dot on desktop */}
                <div className="hidden md:block md:w-1/2"></div>

                {/* Card */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div className="glass-card p-6 hover:border-blue-500/40 transition-all">
                    {/* Date badge */}
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 mb-3 rounded-md bg-blue-900/30 border border-blue-500/20">
                      <span className="font-mono-custom text-blue-400 text-xs">{item.date}</span>
                    </div>

                    {/* Status badge (Ongoing) */}
                    {item.status && (
                      <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 text-xs text-emerald-400 bg-emerald-900/20 border border-emerald-500/20 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        {item.status}
                      </span>
                    )}

                    <h3 className="font-display text-xl font-bold text-white mt-2 mb-1">{item.degree}</h3>
                    <p className="text-gray-400 text-sm mb-3">{item.institution}</p>

                    {item.score && (
                      <div className="inline-block px-3 py-1 bg-white/5 text-gray-300 text-xs rounded-md border border-white/10">
                        Score: <span className="text-white font-semibold">{item.score}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
