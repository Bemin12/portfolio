import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import SectionHeading from './SectionHeading';

const projects = [
  {
    title: 'E-Commerce API',
    description:
      'Full-featured e-commerce REST API built with Node.js, Express, TypeScript, and MongoDB. Covers auth, product management, cart, order processing, Stripe payments, and email via Nodemailer. Implements JWT auth, RBAC, and security middleware.',
    tags: ['Node.js', 'TypeScript', 'MongoDB', 'Stripe', 'JWT'],
    github: 'https://github.com/Bemin12/e-commerce-TS-version',
  },
  {
    title: 'Natours',
    description:
      'Travel booking platform backend with RESTful APIs for tours, users, bookings, and reviews. JWT + refresh token auth with email verification, password reset, Stripe payment integration, and SSR via Pug templates.',
    tags: ['Node.js', 'Express', 'MongoDB', 'Stripe', 'Pug'],
    github: 'https://github.com/Bemin12/natours',
  },
  {
    title: 'ReviewRant',
    description:
      'University graduation project . a community platform connecting users with restaurants and cafes. Features advanced search with filtering, sorting, geolocation, and pagination. Comprehensive review system with ratings, comments, likes, and Cloudinary photo uploads.',
    tags: ['Node.js', 'MongoDB', 'Cloudinary', 'Geolocation'],
    github: null,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-zinc-900/50">
      <div className="max-w-5xl mx-auto">
        <SectionHeading>Projects</SectionHeading>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-xl border border-zinc-800 hover:border-amber-400/50 transition-colors duration-200 p-6 bg-zinc-900 flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-zinc-100 font-semibold text-lg">
                  {project.title}
                </h3>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="text-zinc-500 hover:text-amber-400 transition-colors duration-200 text-sm shrink-0"
                  >
                    <FontAwesomeIcon icon={faGithub} className="mr-1.5" />
                    <FontAwesomeIcon
                      icon={faArrowUpRightFromSquare}
                      size="xs"
                    />
                  </a>
                )}
              </div>

              <p className="text-zinc-400 text-sm leading-relaxed flex-1">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-800">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-amber-400/70"
                  >
                    #{tag}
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
