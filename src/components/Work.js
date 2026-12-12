import React from "react";
import { work } from "../data/portfolio";

const smallCard = "card lift flex flex-[1_1_300px] flex-col gap-4 p-8";
const bigNumber = "text-[clamp(44px,4.4vw,64px)] font-bold leading-none tracking-[-0.03em]";

const Work = () => (
  <section id="work" className="container-page flex flex-col gap-14 pt-[120px]">
    <div className="flex flex-col gap-3.5">
      <p className="eyebrow">01 · Agadia Systems · 2026</p>
      <h2 className="section-title max-w-[16em]">
        An assistant that reads the documentation so analysts don't have to.
      </h2>
      <p className="max-w-[60ch] text-lg text-mute">
        Business analysts and QA ask a question and get an answer with the page
        it came from. It's an internal platform, so it's shown here in numbers.
      </p>
    </div>

    <div className="flex flex-wrap items-center gap-x-[72px] gap-y-8 rounded-[32px] border border-hair bg-panel p-[clamp(28px,4.5vw,72px)]">
      <div className="min-w-0">
        <p className="x3d text-[clamp(120px,17vw,270px)] font-extrabold leading-[0.86] tracking-[-0.06em] text-volt">
          20×
        </p>
        <p className="mt-[34px] text-[22px] font-semibold">faster search, same quality</p>
      </div>
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[26px]">
        {work.speed.map((row) => (
          <div key={row.label} className="flex flex-col gap-2.5">
            <p className="label">{row.label}</p>
            <div className="flex items-center gap-3.5">
              <div className="h-[26px] flex-1 rounded-[7px] bg-rule" />
              <span className="w-[92px] shrink-0 text-right font-mono text-soft">
                {row.before}
              </span>
            </div>
            <div className="flex items-center gap-3.5">
              <div className="h-[26px] flex-1 rounded-[7px] bg-track">
                <div
                  className="h-full rounded-[7px] bg-volt"
                  style={{ width: row.afterWidth }}
                />
              </div>
              <span className="w-[92px] shrink-0 text-right font-mono text-volt">
                {row.after}
              </span>
            </div>
          </div>
        ))}
        <p className="text-[15px] text-mute">{work.speedNote}</p>
      </div>
    </div>

    <div className="flex flex-wrap gap-5">
      <article className="card lift flex flex-[2_1_480px] flex-col gap-[22px] p-8">
        <p className="label">Retrieval, rebuilt on GPT-4.1 and Claude</p>
        <div className="flex flex-wrap gap-x-14 gap-y-5">
          {work.retrieval.map((item) => (
            <div key={item.label}>
              <p className="text-[clamp(54px,6.4vw,96px)] font-bold leading-[0.95] tracking-[-0.04em]">
                {item.value}
              </p>
              <p className="mt-2.5 text-mute">{item.label}</p>
            </div>
          ))}
        </div>
      </article>

      <article className="lift flex min-w-0 flex-[1_1_300px] flex-col gap-3.5 rounded-3xl bg-volt p-8 text-night">
        <p className="font-mono text-[13px] text-volt-label">Evaluation, built from scratch</p>
        <p className="text-[clamp(54px,5.4vw,84px)] font-bold leading-[0.95] tracking-[-0.04em]">
          {work.evaluation.value}
        </p>
        <p className="font-medium text-volt-ink">{work.evaluation.text}</p>
      </article>

      {work.improvements.map((item) => (
        <article key={item.label} className={smallCard}>
          <p className="label">{item.label}</p>
          <p className={bigNumber}>
            {item.value}
            <span className="text-[0.45em] font-medium tracking-normal text-mute">
              {" "}
              from {item.from}
            </span>
          </p>
          <div className="relative h-3 rounded-md bg-track" aria-hidden="true">
            <div
              className="absolute inset-y-0 left-0 rounded-md bg-volt"
              style={{ width: `${item.after}%` }}
            />
            <div
              className="absolute inset-y-0 left-0 rounded-md bg-dull"
              style={{ width: `${item.before}%` }}
            />
          </div>
          <p className="text-[15px] text-mute">{item.note}</p>
        </article>
      ))}

      <article className={smallCard}>
        <p className="label">{work.requirements.label}</p>
        <p className={bigNumber}>{work.requirements.value}</p>
        <p className="text-xl text-mute">
          <span className="sr-only">down from </span>
          <s>{work.requirements.was}</s>
        </p>
        <p className="text-[15px] text-mute">{work.requirements.note}</p>
      </article>
    </div>

    <div className="flex flex-wrap items-center gap-x-10 gap-y-3 rounded-3xl border border-hair px-8 py-7">
      <p className="text-[clamp(28px,3vw,42px)] font-bold leading-[1.05] tracking-[-0.03em]">
        {work.deepAnalysis.value}
      </p>
      <p className="min-w-0 flex-[1_1_320px] text-mute">{work.deepAnalysis.text}</p>
    </div>
  </section>
);

export default Work;
