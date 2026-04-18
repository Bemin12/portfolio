import SectionHeading from './SectionHeading';

const education = [
  {
    institution: 'Information Technology Institute (ITI)',
    degree:
      'Intensive Code Camp - Full-Stack Web & Generative AI Development (MEA|RN)',
    period: 'Jan 2026 - Present',
    notes: ['5-month scholarship', 'MERN stack, NestJS, Angular, AI tooling'],
  },
  {
    institution: 'Fayoum University',
    degree:
      'Bachelor of Computer Science - Faculty of Computers and Information',
    period: 'Oct 2020 - May 2024',
    notes: [
      'GPA: 3.57 / 4.00',
      'Ranked 5th in department',
      'Graduation Project: A+',
    ],
  },
  {
    institution: 'Aspire / USAID / AUC',
    degree: 'Training for Employment Skills',
    period: 'April 2024',
    notes: ['Leadership, Critical Thinking, Communication, Time Management'],
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 px-6 max-w-5xl mx-auto">
      <SectionHeading>Education</SectionHeading>

      <div className="mt-12 relative">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-zinc-800" />

        <div className="space-y-10">
          {education.map((item) => (
            <div key={item.institution} className="pl-8 relative">
              <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-amber-400 -translate-x-[3.5px]" />

              <div className="rounded-xl border border-zinc-800 hover:border-amber-400/40 transition-colors duration-200 p-6 bg-zinc-900/40">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <h3 className="text-zinc-100 font-semibold">
                    {item.institution}
                  </h3>
                  <span className="font-mono text-xs text-zinc-500 shrink-0">
                    {item.period}
                  </span>
                </div>
                <p className="text-zinc-400 text-sm mb-3">{item.degree}</p>
                <ul className="flex flex-wrap gap-2">
                  {item.notes.map((note) => (
                    <li
                      key={note}
                      className="text-xs font-mono text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
