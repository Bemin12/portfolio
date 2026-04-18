import SectionHeading from './SectionHeading';

const skillGroups = [
  {
    category: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    category: 'Frameworks & Libraries',
    skills: ['Node.js', 'Express.js', 'NestJS', 'React', 'Angular'],
  },
  {
    category: 'Databases',
    skills: ['MongoDB', 'SQL Server', 'Mongoose'],
  },
  {
    category: 'APIs & Protocols',
    skills: ['RESTful APIs', 'GraphQL', 'JWT', 'Stripe'],
  },
  {
    category: 'Tools & Practices',
    skills: ['Git', 'GitHub', 'Postman', 'Jest', 'OOP', 'Unit Testing'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-zinc-900/50">
      <div className="max-w-5xl mx-auto">
        <SectionHeading>Skills</SectionHeading>

        <div className="mt-12 space-y-10">
          {skillGroups.map(({ category, skills }) => (
            <div key={category}>
              <p className="font-mono text-xs text-amber-400 uppercase tracking-[0.25em] mb-4">
                {category}
              </p>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-1.5 rounded-full border border-zinc-700 text-zinc-300 text-sm hover:border-amber-400 hover:text-amber-400 transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
