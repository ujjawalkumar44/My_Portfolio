const contacts = [
  { icon: '✉️', label: 'Email', value: 'ujjawalkumar0414@gmail.com', href: 'mailto:ujjawalkumar0414@gmail.com', cta: 'Send Email' },
  { icon: '📞', label: 'Phone', value: '+91 8340254119', href: 'tel:+918340254119', cta: 'Call Me' },
  { icon: '💼', label: 'LinkedIn', value: 'Ujjawal Kumar', href: 'https://www.linkedin.com/in/ujjawal-kumar-14t04', cta: 'Connect' },
  { icon: '🐙', label: 'GitHub', value: '@ujjawalkumar44', href: 'https://github.com/ujjawalkumar44', cta: 'Follow' },
];

const Contact = () => {
  return (
    <section id="contact" className="relative z-10 w-full min-h-[70vh] py-24 px-4 md:px-20 flex flex-col items-center justify-center">
      <div className="w-full max-w-4xl">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="font-mono-custom text-blue-400 text-xs tracking-widest uppercase mb-3">// Contact</p>
          <h2 className="section-heading">Let's Connect</h2>
          <div className="divider-glow max-w-xs mx-auto"></div>
          <p className="text-gray-400 text-lg mt-4 max-w-xl mx-auto">
            I'm always open to discussing AI/ML opportunities, collaborations, or just chatting about gaming and tech.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {contacts.map((c, i) => (
            <a
              key={i}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel={c.href.startsWith('http') ? 'noreferrer' : undefined}
              className="glass-card card-hover p-6 flex items-center gap-4 group"
            >
              <div className="text-3xl flex-shrink-0 animate-float" style={{ animationDelay: `${i * 0.25}s` }}>{c.icon}</div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-mono-custom text-gray-500 uppercase tracking-wider mb-0.5">{c.label}</div>
                <div className="text-white font-medium text-sm truncate">{c.value}</div>
              </div>
              <span className="text-blue-400 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {c.cta} ↗
              </span>
            </a>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="text-center">
          <a href="mailto:ujjawalkumar0414@gmail.com" className="btn-primary mx-auto">
            <span>✉️ Get In Touch</span>
          </a>
        </div>

        {/* Footer text */}
        <p className="text-center text-gray-700 text-xs mt-16 font-mono-custom">
          © 2026 Ujjawal Kumar · Built with React, Three.js & ♥
        </p>
      </div>
    </section>
  );
};

export default Contact;
