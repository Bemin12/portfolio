import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

const contacts = [
  {
    icon: faLinkedin,
    href: 'https://linkedin.com/in/bemin-raafat',
    label: 'LinkedIn',
  },
  { icon: faGithub, href: 'https://github.com/Bemin12', label: 'GitHub' },
  { icon: faEnvelope, href: 'mailto:beminraafat@gmail.com', label: 'Email' },
  { icon: faPhone, href: 'tel:+201286971732', label: 'Phone' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 max-w-5xl mx-auto"
    >
      <p className="font-mono text-amber-400 text-sm tracking-[0.3em] uppercase mb-5">
        Hello, I&apos;m
      </p>

      <h1 className="text-6xl sm:text-7xl font-bold text-zinc-50 leading-tight mb-4">
        Bemin
        <br />
        <span className="text-zinc-400">Raafat</span>
      </h1>

      <div className="flex items-center gap-3 mb-8">
        <span className="h-px w-10 bg-amber-400" />
        <p className="text-zinc-400 text-lg tracking-wide">Backend Developer</p>
      </div>

      <p className="text-zinc-500 max-w-lg text-base leading-relaxed mb-10">
        Building reliable, scalable APIs with Node.js and TypeScript. Currently
        enrolled at ITI's Intensive Code Camp . expanding into full-stack with
        React and Angular.
      </p>

      <div className="flex items-center gap-6 mb-12">
        {contacts.map(({ icon, href, label }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={label}
            className="text-zinc-500 hover:text-amber-400 transition-colors duration-200 text-xl"
          >
            <FontAwesomeIcon icon={icon} />
          </a>
        ))}
      </div>

      <div>
        <a
          href="#projects"
          className="inline-block border border-amber-400 text-amber-400 px-7 py-3 text-sm font-mono tracking-wider hover:bg-amber-400 hover:text-zinc-950 transition-all duration-200"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}
