import React from "react";
import { devteam } from "../data/portfolio";

const ext = { target: "_blank", rel: "noopener noreferrer" };

const Passed = () => <span className="text-volt">"passed"</span>;

const PassedBadge = () => (
  <span className="inline-flex items-center gap-1.5 rounded-full bg-volt px-2.5 py-1 font-mono text-[13px] text-night">
    <svg
      aria-hidden="true"
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m2.5 6.5 2.5 2.5 4.5-5.5" />
    </svg>
    passed
  </span>
);

const layerBase =
  "absolute inset-0 flex items-end rounded-2xl px-3.5 py-2 text-[17px] font-bold";

const layerTone = (index, total) => {
  if (index === total - 1) return "bg-volt font-extrabold text-night";
  if (index === total - 2) return "border border-mute bg-[rgba(40,45,54,0.94)]";
  return "border border-rule bg-[rgba(27,30,36,0.92)]";
};

const DevTeam = () => {
  const { agents } = devteam;
  const last = agents.length - 1;

  return (
    <section id="devteam" className="container-page flex flex-col gap-14 pt-[140px]">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-3.5">
          <p className="eyebrow">02 · Open source · MIT · 2026</p>
          <h2 className="section-title max-w-[14em]">
            DevTeam AI. A software team made of agents, on your laptop.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={devteam.githubUrl} {...ext} className="btn-volt px-[26px]">
            Source on GitHub
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 10 10 4M5 4h5v5" />
            </svg>
          </a>
          <a href={devteam.runsUrl} {...ext} className="btn-ghost px-[26px]">
            Example runs
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-12 gap-y-6 rounded-[32px] border border-hair bg-panel p-[clamp(24px,4vw,56px)]">
        <div
          aria-hidden="true"
          className="flex h-[520px] min-w-0 flex-[1_1_380px] items-end justify-center pb-24"
          style={{ perspective: "1500px" }}
        >
          <div className="iso relative h-[170px] w-[250px]">
            {agents.map((agent, index) => (
              <div
                key={agent.name}
                className={`${layerBase} ${layerTone(index, agents.length)}`}
                style={{ transform: `translateZ(${index * 54}px)` }}
              >
                {agent.name}
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[22px]">
          <p className="max-w-[44ch] text-xl text-soft">
            Give it a repository and a request in plain English. The work climbs
            the stack, and the Reviewer sends failures back down.
          </p>
          <ol className="flex flex-col border-b border-seam">
            {agents.map((agent, index) => (
              <li key={agent.name} className="flex gap-4 border-t border-seam py-3">
                <span
                  className={`w-5 shrink-0 pt-[3px] font-mono text-[13px] ${
                    index === last ? "text-volt" : "text-mute"
                  }`}
                >
                  {index + 1}
                </span>
                <span>
                  <b className={`font-bold ${index === last ? "text-volt" : ""}`}>
                    {agent.name}
                  </b>{" "}
                  <span className="text-mute">{agent.does}</span>
                </span>
              </li>
            ))}
          </ol>
          <ul className="flex flex-wrap gap-2 font-mono text-[13px] text-soft">
            {devteam.routes.map((route) => (
              <li key={route} className="rounded-lg border border-dashed border-rule px-3 py-[7px]">
                {route}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dl className="flex flex-wrap gap-5">
        {devteam.stats.map((stat) => (
          <div key={stat.label} className="card lift flex flex-[1_1_200px] flex-col-reverse justify-end p-7">
            <dt className="mt-2.5 text-mute">{stat.label}</dt>
            <dd
              className={`text-[clamp(48px,5vw,76px)] font-bold leading-none tracking-[-0.04em] ${
                stat.accent ? "text-volt" : ""
              }`}
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center gap-x-12 gap-y-8">
        <div className="min-w-0 flex-[1_1_460px]" style={{ perspective: "1600px" }}>
          <div className="code3d overflow-hidden rounded-[18px] border border-edge bg-code shadow-[-30px_40px_80px_rgba(0,0,0,0.6)]">
            <p className="border-b border-seam px-[22px] py-3.5 font-mono text-xs text-mute">
              {devteam.runFile}
            </p>
            <pre className="whitespace-pre-wrap break-words p-[22px] font-mono text-[13px] leading-[1.7] text-[#D5D8DE]">
              {`{
  "task_id": "fix-failing-test",
  "feature_request": "Fix the failing ping endpoint test so GET /ping returns {\\"message\\": \\"pong\\"}.",
  "files_changed": ["app/main.py", "tests/test_main.py"],
  "tests_passed": 1,
  "tests_failed": 0,
  "quality_gates": {
    "bandit": `}
              <Passed />
              {`,
    "mypy": `}
              <Passed />
              {`,
    "pytest": `}
              <Passed />
              {`,
    "ruff": `}
              <Passed />
              {`
  },
  "status": `}
              <Passed />
              {`
}`}
            </pre>
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-3">
          <h3 className="text-[22px] font-bold">A real run file, and the scoreboard</h3>
          <div className="overflow-x-auto rounded-[20px] border border-hair bg-panel px-6 py-1.5">
            <table className="scoreboard w-full min-w-[520px] text-[15px]">
              <thead>
                <tr>
                  <th scope="col" className="w-[40%]">Task</th>
                  <th scope="col" className="w-[18%]">Iterations</th>
                  <th scope="col" className="w-[18%]">Tests</th>
                  <th scope="col" className="w-[24%]">Gates</th>
                </tr>
              </thead>
              <tbody>
                {devteam.scoreboard.map((row) => (
                  <tr key={row.task}>
                    <th scope="row" className="!font-medium">{row.task}</th>
                    <td className="font-mono">{row.iterations}</td>
                    <td className="font-mono">{row.tests}</td>
                    <td>
                      <PassedBadge />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[13px] text-mute">
            Tests and gates run live in the evaluation harness; iteration counts
            are recorded from earlier runs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DevTeam;
