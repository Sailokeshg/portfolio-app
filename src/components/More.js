import React from "react";
import { credentials, more, peerReview } from "../data/portfolio";

const LinkRow = ({ links }) => (
  <div className="flex flex-wrap gap-x-6 gap-y-1">
    {links.map((link) => (
      <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className="link"
      >
        {link.label}
      </a>
    ))}
  </div>
);

const More = () => (
  <section id="more" className="container-page flex flex-col gap-10 pt-[140px]">
    <div className="flex flex-col gap-3.5">
      <p className="eyebrow">04 · Projects and research</p>
      <h2 className="section-title">Also built, also published</h2>
    </div>

    <div className="flex flex-wrap gap-5">
      {more.map((item) => (
        <article
          key={item.title}
          className="card lift flex flex-[1_1_440px] flex-col items-start gap-3 p-8"
        >
          <p className="label">{item.kicker}</p>
          <h3 className="text-[26px] font-bold leading-[1.2]">{item.title}</h3>
          <p className="text-soft">{item.text}</p>
          {item.stack && <p className="label">{item.stack}</p>}
          {item.links && <LinkRow links={item.links} />}
        </article>
      ))}
    </div>

    <div className="flex flex-wrap items-center gap-x-12 gap-y-4 rounded-3xl border border-hair px-8 py-6">
      <p className="text-[clamp(24px,2.4vw,34px)] font-bold leading-[1.1] tracking-[-0.02em]">
        {peerReview.value}
      </p>
      <p className="min-w-0 flex-[1_1_360px] text-[15px] text-mute">{peerReview.text}</p>
      <LinkRow links={peerReview.links} />
    </div>

    <ul className="flex flex-wrap gap-2.5 font-mono text-[13px] text-soft">
      {credentials.map((item) => (
        <li key={item} className="rounded-full border border-edge px-3.5 py-[9px]">
          {item}
        </li>
      ))}
    </ul>
  </section>
);

export default More;
