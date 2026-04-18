import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';

const socials = [
  { icon: faLinkedin, href: 'https://linkedin.com/in/bemin-raafat', label: 'LinkedIn' },
  { icon: faGithub, href: 'https://github.com/Bemin12', label: 'GitHub' },
  { icon: faEnvelope, href: 'mailto:beminraafat@gmail.com', label: 'Email' },
  { icon: faPhone, href: 'tel:+201286971732', label: 'Phone' },
];

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-zinc-800 py-16 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-mono text-amber-400 font-semibold tracking-widest uppercase text-sm mb-1">
            Bemin Raafat
          </p>
          <p className="text-zinc-500 text-sm">Backend Developer · Cairo, Egypt</p>
        </div>

        <div className="flex items-center gap-6">
          {socials.map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              aria-label={label}
              className="text-zinc-500 hover:text-amber-400 transition-colors duration-200 text-lg"
            >
              <FontAwesomeIcon icon={icon} />
            </a>
          ))}
        </div>

        <p className="text-zinc-700 text-xs font-mono">
          © {new Date().getFullYear()} · Built with React
        </p>
      </div>
    </footer>
  );
}
