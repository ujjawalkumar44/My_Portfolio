const About = () => {
  const highlights = [
    { icon: '🎓', label: 'B.Tech CSE', sub: 'KIIT, 2027' },
    { icon: '🤖', label: 'AI/ML Focus', sub: 'Projects & Research' },
    { icon: '🎮', label: 'Gamer', sub: 'Problem Solving' },
    { icon: '💪', label: 'Gym Routine', sub: 'Discipline & Focus' },
  ];

  return (
    <section id="about" className="relative z-10 w-full min-h-screen py-24 px-4 md:px-20 flex flex-col items-center justify-center">
      <div className="w-full max-w-5xl">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="font-mono-custom text-blue-400 text-xs tracking-widest uppercase mb-3">// About</p>
          <h2 className="section-heading">Who Am I?</h2>
          <div className="divider-glow max-w-xs mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Story */}
          <div className="lg:col-span-3 glass-card p-8 md:p-10 space-y-5 text-gray-300 leading-relaxed text-base">
            <p>
              I'm <span className="text-white font-semibold">Ujjawal Kumar</span>, a final-year B.Tech CSE student at KIIT, graduating in 2027. I got into AI/ML because I was fascinated by how data and algorithms could solve real-world problems — starting with Python and machine learning, then branching into deep learning, NLP, and Generative AI as I built projects myself.
            </p>
            <p>
              I've worked on projects like an <span className="text-blue-400 font-medium">AI-powered predictive maintenance system</span> and a <span className="text-blue-400 font-medium">GenAI chatbot</span>, which made me realize how much I enjoy turning AI concepts into practical, working applications. That's what's driving me to build my career in AI/ML.
            </p>
            <p>
              Outside of tech, I'm into gaming — it's my way to relax while sharpening problem-solving skills — and I hit the gym regularly to stay disciplined and keep a healthy routine.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <div
                key={i}
                className="glass-card p-5 flex flex-col items-center text-center gap-2"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <span className="text-3xl animate-float" style={{ animationDelay: `${i * 0.3}s` }}>{h.icon}</span>
                <span className="text-white font-semibold text-sm">{h.label}</span>
                <span className="text-gray-500 text-xs">{h.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
