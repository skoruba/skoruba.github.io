import { ArrowRight, Github, Star } from "lucide-react";
import TokenCard from "./TokenCard";

interface Props {
  stats: {
    /** Stars of all listed projects together. */
    stars: number;
    since: number;
  };
}

/** 4594 -> "4.6k" */
const compact = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(n);

const Hero = ({ stats }: Props) => {
  return (
    <section className="relative pt-12 sm:pt-16 lg:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <p
            className="animate-slide-up text-balance text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
            style={{ animationDelay: "0.05s" }}
          >
            Open-source tools <br className="hidden lg:block" />
            for{" "}
            <span className="text-blue-500">
              <span className="whitespace-nowrap">OpenID Connect</span> and OAuth
            </span>
            .
          </p>

          <p
            className="mx-auto mt-5 max-w-xl animate-slide-up text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg lg:mx-0"
            style={{ animationDelay: "0.1s" }}
          >
            I work on identity and access management, and most of what I build
            is open source. My main project is currently the Skoruba Admin UI
            for Duende IdentityServer.
          </p>

          <div
            className="mt-8 flex animate-slide-up flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            style={{ animationDelay: "0.15s" }}
          >
            <a href="#projects" className="btn-primary group">
              View projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://github.com/skoruba"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Github className="h-4 w-4" />
              GitHub profile
            </a>
          </div>

          <p
            className="mt-6 flex animate-fade-in flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-slate-500 dark:text-slate-400 lg:justify-start"
            style={{ animationDelay: "0.3s" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              <strong className="font-semibold text-slate-900 dark:text-white">
                {compact(stats.stars)}
              </strong>{" "}
              stars on GitHub
            </span>
            <span aria-hidden="true">·</span>
            <span>open source since {stats.since}</span>
          </p>
        </div>

        <div
          className="order-first mx-auto w-full min-w-0 max-w-[15rem] animate-slide-up sm:max-w-[21rem] lg:order-none"
          style={{ animationDelay: "0.2s" }}
        >
          <TokenCard since={stats.since} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
