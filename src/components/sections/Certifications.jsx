const certs = [
  {
    icon: '📊',
    title: "Data Analytics",
    issuer: "Skillsetmaster",
    date: "August 2026",
    certId: "SM-WKVH-0QDJ",
    link: "https://drive.google.com/file/d/1UCtUqTsRVKoImKTB38PcvqM7pB-UyPG6/view?usp=sharing",
    color: "border-blue-500/20 hover:border-blue-500/50"
  },
  {
    icon: '🎓',
    title: "The Ultimate Job Ready Data Science Course",
    issuer: "CodeWithHarry",
    date: "October 24, 2025",
    certId: "CWH-THE-ULTIMATE-JOB-READY-DATA-SCIENCE-COURSE-5X42CE31",
    link: "https://drive.google.com/file/d/1QgUHziuknbT4FImeVQJ5hywZ2Sw73_Rf/view?usp=sharing",
    color: "border-purple-500/20 hover:border-purple-500/50"
  }
];

const Certifications = () => {
  return (
    <section id="certifications" className="relative z-10 w-full min-h-[60vh] py-24 px-4 md:px-20 flex flex-col items-center">
      <div className="w-full max-w-4xl">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="font-mono-custom text-blue-400 text-xs tracking-widest uppercase mb-3">// Certifications</p>
          <h2 className="section-heading">Credentials</h2>
          <div className="divider-glow max-w-xs mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certs.map((cert, index) => (
            <div
              key={index}
              className={`glass-card card-hover p-8 border flex flex-col justify-between ${cert.color}`}
            >
              <div>
                <div className="text-4xl mb-4">{cert.icon}</div>
                <h3 className="font-display text-lg font-bold text-white mb-1">{cert.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{cert.issuer}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 bg-blue-900/30 text-blue-300 text-xs rounded-full border border-blue-500/20">
                    {cert.date}
                  </span>
                </div>
                <div className="font-mono-custom text-xs text-gray-600 mb-5 break-all">
                  ID: {cert.certId}
                </div>
              </div>
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-300 transition-colors group"
              >
                <span>View Certificate</span>
                <span className="transition-transform group-hover:translate-x-1">↗</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
