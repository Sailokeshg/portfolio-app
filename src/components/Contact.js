import React from "react";
import { personalInfo } from "../data/portfolio";

const ext = { target: "_blank", rel: "noopener noreferrer" };
const darkLink =
  "py-2.5 underline decoration-1 underline-offset-[3px] hover:decoration-2";

const Contact = () => (
  <section id="contact" className="container-page pt-[140px]">
    <div className="flex flex-col items-start gap-9 rounded-[40px] bg-volt p-[clamp(32px,6vw,96px)] text-night">
      <h2 className="max-w-[10em] text-[clamp(44px,7.4vw,120px)] font-extrabold leading-[0.94] tracking-[-0.045em]">
        Let's talk retrieval, agents and evals.
      </h2>
      <a
        href={`mailto:${personalInfo.email}`}
        className="break-all rounded-full bg-night px-[34px] py-5 text-[clamp(16px,1.6vw,22px)] font-bold text-white transition-colors hover:bg-[#1B1E24] focus-visible:outline-night"
      >
        {personalInfo.email}
      </a>
      <div className="flex flex-wrap gap-x-7 gap-y-1 font-bold [&_a:focus-visible]:outline-night">
        <a href={personalInfo.phoneHref} className={darkLink}>
          {personalInfo.phone}
        </a>
        <a href={personalInfo.linkedin} {...ext} className={darkLink}>
          LinkedIn
        </a>
        <a href={personalInfo.github} {...ext} className={darkLink}>
          GitHub
        </a>
        <a href={personalInfo.resumeUrl} {...ext} className={darkLink}>
          Résumé (PDF)
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
