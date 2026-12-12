import React, { useRef } from "react";
import DocumentField from "./DocumentField";
import { heroStats, personalInfo } from "../data/portfolio";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "DevTeam AI", href: "#devteam" },
  { label: "Experience", href: "#experience" },
  { label: "Research", href: "#more" },
];

const Hero = () => {
  const pointer = useRef({ x: 0, y: 0 });

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointer.current = {
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  return (
    <section
      id="top"
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[860px] flex-col border-b border-hair"
    >
      <DocumentField pointer={pointer} />

      <header className="container-page relative flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5">
        <a href="#top" className="flex items-center gap-3 text-[17px] font-bold">
          <span
            aria-hidden="true"
            className="flex h-[38px] w-[38px] items-center justify-center rounded-[11px] bg-volt font-mono text-sm font-normal text-night"
          >
            {personalInfo.initials}
          </span>
          {personalInfo.name}
        </a>
        <nav
          aria-label="Primary"
          className="flex flex-wrap items-center gap-x-[26px] gap-y-1 text-[15px] font-medium"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-2.5 transition-colors hover:text-volt"
            >
              {link.label}
            </a>
          ))}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-rule px-5 py-[11px] transition-colors hover:border-volt hover:text-volt"
          >
            Résumé
          </a>
        </nav>
      </header>

      <div className="container-page relative flex flex-1 flex-col items-start justify-center gap-[30px] pb-12 pt-10">
        <p className="flex items-center gap-2.5 rounded-full border border-edge bg-panel px-3.5 py-2 font-mono text-[13px] text-soft">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-volt" />
          {personalInfo.role}
        </p>
        <h1 className="max-w-[11.5em] text-[clamp(42px,6.6vw,104px)] font-bold leading-[0.98] tracking-[-0.04em]">
          AI that answers from 210,000 documents, and{" "}
          <span className="text-volt">cites every one.</span>
        </h1>
        <p className="max-w-[46ch] text-[clamp(17px,1.4vw,20px)] text-soft">
          I lead the seven engineers who build it, for healthcare
          prior-authorization teams. I wrote the first commit.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#work" className="btn-volt">
            See the work
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
            </svg>
          </a>
          <a href={`mailto:${personalInfo.email}`} className="btn-ghost bg-panel">
            Email me
          </a>
        </div>
        <p className="font-mono text-xs text-mute">
          Illustration: each dot ≈ 150 documents · lit dots: the evidence
          pulled for one answer · move your pointer
        </p>
      </div>

      <dl className="container-page relative flex flex-wrap gap-y-6 border-t border-hair pb-9 pt-7">
        {heroStats.map((stat) => (
          <div key={stat.label} className="flex min-w-0 flex-[1_1_200px] flex-col-reverse justify-end">
            <dt className="mt-1.5 text-sm text-mute">{stat.label}</dt>
            <dd className="text-[clamp(34px,3.8vw,56px)] font-bold leading-none tracking-[-0.03em]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Hero;
