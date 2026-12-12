import React from "react";
import { experience } from "../data/portfolio";

const Experience = () => (
  <section id="experience" className="container-page flex flex-col gap-10 pt-[140px]">
    <div className="flex flex-col gap-3.5">
      <p className="eyebrow">03 · 2021 – now</p>
      <h2 className="section-title">Experience</h2>
    </div>

    <div className="flex flex-wrap gap-5">
      {experience.map((job) => (
        <article
          key={job.company}
          className={`card lift flex flex-[1_1_340px] flex-col gap-3.5 p-8 ${
            job.current ? "!border-volt" : ""
          }`}
        >
          <p
            className={`text-[clamp(44px,4.6vw,68px)] font-extrabold leading-none tracking-[-0.04em] ${
              job.current ? "text-volt" : ""
            }`}
          >
            {job.year}
            <span
              className={`text-[0.4em] font-medium tracking-normal ${
                job.current ? "" : "text-mute"
              }`}
            >
              {" "}
              – {job.until}
            </span>
          </p>
          <h3 className="text-2xl font-bold">{job.company}</h3>
          <p className="label">{job.role}</p>
          <p className="text-soft">{job.summary}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-2 font-mono text-[13px]">
            {job.highlights.map((item) => (
              <li
                key={item}
                className={`rounded-full px-[11px] py-[5px] ${
                  job.current ? "bg-volt text-night" : "border border-rule"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
