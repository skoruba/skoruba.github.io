import { Heart, Linkedin, Mail, MessagesSquare } from "lucide-react";

const community = [
  {
    label: "Join the Discord",
    description: "Questions and discussion about the Admin UI",
    href: "https://discord.gg/qTqQCSKWkX",
    icon: MessagesSquare,
  },
  {
    label: "Sponsor on GitHub",
    description: "Support the open-source work",
    href: "https://github.com/sponsors/skoruba",
    icon: Heart,
  },
];

const Contact = () => {
  return (
    <section className="pb-16 pt-6 sm:pb-24">
      <div className="card overflow-hidden">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
          <div className="p-7 sm:p-10">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
              Contact
            </p>
            <h2
              id="contact"
              className="mt-2 scroll-mt-24 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl"
            >
              Get in touch
            </h2>
            <p className="mt-3 max-w-md text-slate-600 dark:text-slate-400">
              Questions about Duende IdentityServer, the Admin UI, or an
              identity project? Email me.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="mailto:jan@skoruba.com" className="btn-primary">
                <Mail className="h-4 w-4" />
                jan@skoruba.com
              </a>
              <a
                href="https://linkedin.com/in/skoruba"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <ul className="divide-y divide-slate-200/80 border-t border-slate-200/80 bg-slate-50/70 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950/40 lg:border-l lg:border-t-0">
            {community.map(({ label, description, href, icon: Icon }) => (
              <li key={label} className="lg:h-1/2">
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full items-center gap-4 px-7 py-5 transition-colors hover:bg-white dark:hover:bg-slate-900 sm:px-10"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors group-hover:border-blue-400 group-hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:border-blue-500 dark:group-hover:text-blue-300">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                      {label}
                    </span>
                    <span className="block text-sm text-slate-500 dark:text-slate-400">
                      {description}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Contact;
