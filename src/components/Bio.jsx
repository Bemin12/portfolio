import SectionHeading from './SectionHeading';

export default function Bio() {
  return (
    <section id="bio" className="py-24 px-6 max-w-5xl mx-auto">
      <SectionHeading>About</SectionHeading>

      <div className="grid md:grid-cols-2 gap-12 mt-12">
        <div className="space-y-5 text-zinc-400 leading-relaxed">
          <p>
            I'm a backend developer based in Cairo, Egypt, with a BSc in
            Computer Science (GPA 3.57, ranked 5th in department). My core stack
            is Node.js, Express, TypeScript, MongoDB, and SQL. I care about
            building APIs that are correct, maintainable, and handle edge cases
            properly.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-8">
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Location', value: 'Cairo, Egypt' },
              { label: 'Degree', value: 'B.Sc. Computer Science' },
              { label: 'GPA', value: '3.57 / 4.00' },
              { label: 'Rank', value: '5th in department' },
            ].map(({ label, value }) => (
              <div key={label} className="border-l-2 border-amber-400 pl-3">
                <p className="text-xs font-mono text-zinc-600 uppercase tracking-wider">
                  {label}
                </p>
                <p className="text-zinc-300 text-sm mt-0.5">{value}</p>
              </div>
            ))}
          </div>

          <a
            href="/Bemin-Raafat-CV.pdf"
            download
            className="inline-flex items-center gap-2 border border-zinc-700 hover:border-amber-400 text-zinc-300 hover:text-amber-400 px-6 py-3 text-sm font-mono tracking-wider transition-all duration-200 self-start"
          >
            ↓ Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
