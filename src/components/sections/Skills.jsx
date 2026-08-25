const skillGroups = [
  { icon: '🐍', category: "Programming & Data Analysis", color: "blue", skills: ["Python", "SQL", "Excel", "Power BI", "Pandas", "NumPy", "Matplotlib"] },
  { icon: '📊', category: "Data Analytics", color: "cyan", skills: ["Data Cleaning", "EDA", "Data Preprocessing", "Data Visualization", "Statistical Analysis", "Feature Analysis"] },
  { icon: '🧠', category: "Machine Learning", color: "indigo", skills: ["Supervised Learning", "Unsupervised Learning", "Linear Regression", "Logistic Regression", "KNN", "Decision Trees", "Random Forest", "XGBoost", "K-Means", "PCA", "Feature Engineering", "Cross-Validation", "Model Evaluation"] },
  { icon: '🔬', category: "Deep Learning", color: "purple", skills: ["Neural Networks", "Perceptron", "Backpropagation", "Gradient Descent", "CNN", "RNN", "LSTM", "GRU", "Transfer Learning", "Dropout", "Batch Normalization"] },
  { icon: '💬', category: "NLP", color: "pink", skills: ["Text Preprocessing", "Tokenization", "TF-IDF", "Word2Vec", "Word Embeddings", "Transformers", "BERT", "Attention"] },
  { icon: '✨', category: "Generative AI", color: "violet", skills: ["LLMs", "Mistral", "Hugging Face", "LangChain", "Prompt Engineering", "LLM Integration"] },
  { icon: '👁️', category: "Computer Vision", color: "teal", skills: ["OpenCV", "PIL", "Image Processing", "Image Classification", "Object Detection"] },
  { icon: '⚙️', category: "AI Engineering", color: "orange", skills: ["FastAPI", "REST APIs", "Streamlit", "Model Deployment"] },
  { icon: '🛠️', category: "Tools", color: "gray", skills: ["Git", "GitHub", "Jupyter Notebook", "VS Code"] }
];

const colorMap = {
  blue:   { card: "border-blue-500/20 hover:border-blue-500/50", tag: "bg-blue-900/30 text-blue-300 border-blue-500/20", icon: "text-blue-400" },
  cyan:   { card: "border-cyan-500/20 hover:border-cyan-500/50",  tag: "bg-cyan-900/30 text-cyan-300 border-cyan-500/20",  icon: "text-cyan-400" },
  indigo: { card: "border-indigo-500/20 hover:border-indigo-500/50", tag: "bg-indigo-900/30 text-indigo-300 border-indigo-500/20", icon: "text-indigo-400" },
  purple: { card: "border-purple-500/20 hover:border-purple-500/50", tag: "bg-purple-900/30 text-purple-300 border-purple-500/20", icon: "text-purple-400" },
  pink:   { card: "border-pink-500/20 hover:border-pink-500/50",  tag: "bg-pink-900/30 text-pink-300 border-pink-500/20",   icon: "text-pink-400" },
  violet: { card: "border-violet-500/20 hover:border-violet-500/50", tag: "bg-violet-900/30 text-violet-300 border-violet-500/20", icon: "text-violet-400" },
  teal:   { card: "border-teal-500/20 hover:border-teal-500/50",  tag: "bg-teal-900/30 text-teal-300 border-teal-500/20",   icon: "text-teal-400" },
  orange: { card: "border-orange-500/20 hover:border-orange-500/50", tag: "bg-orange-900/30 text-orange-300 border-orange-500/20", icon: "text-orange-400" },
  gray:   { card: "border-gray-500/20 hover:border-gray-500/40",  tag: "bg-gray-800/50 text-gray-300 border-gray-600/30",   icon: "text-gray-400" },
};

const Skills = () => {
  return (
    <section id="skills" className="relative z-10 w-full min-h-screen py-24 px-4 md:px-20 flex flex-col items-center">
      <div className="w-full max-w-6xl">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="font-mono-custom text-blue-400 text-xs tracking-widest uppercase mb-3">// Skills</p>
          <h2 className="section-heading">Technical Arsenal</h2>
          <div className="divider-glow max-w-xs mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {skillGroups.map((group, index) => {
            const c = colorMap[group.color];
            return (
              <div
                key={index}
                className={`glass-card p-6 border transition-all duration-300 hover:-translate-y-1 ${c.card}`}
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{group.icon}</span>
                  <h3 className={`font-display font-semibold text-sm ${c.icon}`}>{group.category}</h3>
                </div>

                {/* Skill pills */}
                <div className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill, i) => (
                    <span
                      key={i}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md border ${c.tag}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
