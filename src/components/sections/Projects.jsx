const projects = [
  {
    emoji: '🔧',
    title: "AI-Powered Predictive Maintenance System",
    description: "Machine breakdown prediction using operational and maintenance features. Includes complete data preprocessing, model evaluation, and deployment.",
    tech: ["Python", "Random Forest", "Scikit-learn", "Pandas", "NumPy", "Streamlit"],
    link: "https://predictive-machine-9osnbtypuq2xygguwqnl8r.streamlit.app/",
    color: "from-blue-600/20 to-indigo-600/10"
  },
  {
    emoji: '🤖',
    title: "K AI Bot – GenAI Chatbot",
    description: "A conversational AI assistant leveraging open-source large language models. Built with custom prompt engineering for highly accurate responses.",
    tech: ["Python", "Mistral", "LangChain", "Hugging Face"],
    link: "https://k-ai-bot-whjrpxf28mgujwhrq7x6j5.streamlit.app/",
    color: "from-purple-600/20 to-pink-600/10"
  },
  {
    emoji: '😊',
    title: "Emotion Predictor",
    description: "ML-powered sentiment and emotion detection from text inputs, helping understand the emotional tone of user-provided content.",
    tech: ["Python", "Scikit-learn", "NLP", "Streamlit"],
    link: "https://feeltrack.streamlit.app/",
    color: "from-emerald-600/20 to-teal-600/10"
  },
  {
    emoji: '📧',
    title: "Email Fraud Detection",
    description: "A classification system designed to accurately detect and flag fraudulent or phishing emails using machine learning.",
    tech: ["Python", "Machine Learning", "Streamlit", "Pandas"],
    link: "https://emailfraud00.streamlit.app/",
    color: "from-red-600/20 to-orange-600/10"
  },
  {
    emoji: '❤️',
    title: "Heart Stroke Prediction",
    description: "Predictive modeling for cardiovascular risk assessment, assisting medical professionals with early diagnostic indicators.",
    tech: ["Python", "Machine Learning", "Streamlit", "Data Science"],
    link: "https://ujjawal-heart-app.streamlit.app/",
    color: "from-rose-600/20 to-pink-600/10"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="relative z-10 w-full min-h-screen py-24 px-4 md:px-20 flex flex-col items-center">
      <div className="w-full max-w-5xl">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="font-mono-custom text-blue-400 text-xs tracking-widest uppercase mb-3">// Projects</p>
          <h2 className="section-heading">Featured Work</h2>
          <div className="divider-glow max-w-xs mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative glass-card card-hover p-7 overflow-hidden ${index === 4 ? 'md:col-span-2 md:max-w-md md:mx-auto' : ''}`}
            >
              {/* Background gradient blob */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

              {/* Content */}
              <div className="relative z-10">
                {/* Emoji icon */}
                <div className="text-3xl mb-4">{project.emoji}</div>

                <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-blue-100 transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 text-xs font-mono-custom font-medium text-blue-300 bg-blue-900/30 rounded-md border border-blue-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-white transition-colors group/link"
                >
                  <span>View Live Demo</span>
                  <span className="transition-transform group-hover/link:translate-x-1">↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
