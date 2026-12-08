import { asset } from "../lib/asset";
import { lazy, Suspense, useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { heroStats } from "../content";
import { Counter, Icon } from "./ui";

const CoreScene = lazy(() => import("./CoreScene"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

const consoleScript = [
  { k: "ingest", v: "1,284 records · CRM + web" },
  { k: "model", v: "intent classifier v3 · 0.97" },
  { k: "agent", v: "planning next best action…" },
  { k: "action", v: "3 deals updated · 2 calls booked" },
];

function AgentConsole() {
  const [n, setN] = useState(1);
  useEffect(() => {
    const id = setInterval(() => setN((x) => (x >= consoleScript.length ? 1 : x + 1)), 1600);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="glass console" aria-hidden="true">
      <div className="console-head">
        <i /> TETRA.AGENT · LIVE
      </div>
      <div className="console-lines">
        {consoleScript.slice(0, n).map((l, i) => (
          <motion.div key={`${l.k}-${i}`} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }}>
            <span className="ok">✓</span> <span className="k">{l.k}</span> {l.v}
          </motion.div>
        ))}
        <span className="caret" />
      </div>
    </div>
  );
}

const fade = (d: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero() {
  const reduce = useReducedMotion();
  const [webgl, setWebgl] = useState(false);
  useEffect(() => setWebgl(!reduce && hasWebGL()), [reduce]);

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div>
          <motion.span className="eyebrow" {...fade(0.1)}>
            AI Solutions Studio
          </motion.span>
          <motion.h1 {...fade(0.2)}>
            Intelligence,
            <br />
            <span className="grad-text">engineered</span> for
            <br />
            your business.
          </motion.h1>
          <motion.p className="hero-lead" {...fade(0.35)}>
            Tetra VI designs and builds AI agents, machine learning models and intelligent automation that turn your
            data into decisions, and your workflows into outcomes.
          </motion.p>
          <motion.div className="hero-actions" {...fade(0.5)}>
            <a className="btn btn-primary" href="#contact">
              Book a Strategy Call <Icon name="arrow" />
            </a>
            <a className="btn btn-ghost" href="#lab">
              See an agent work
            </a>
          </motion.div>
          <motion.div className="hero-stats" {...fade(0.65)}>
            {heroStats.map((s) => (
              <div key={s.label}>
                <strong>
                  <Counter to={s.value} suffix={s.suffix} />
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="core"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="core-glow" />
          {webgl ? (
            <Suspense fallback={<img className="core-fallback" src={asset("/assets/brand/tetravi-mark.svg")} alt="" />}>
              <CoreScene />
            </Suspense>
          ) : (
            <img className="core-fallback" src={asset("/assets/brand/tetravi-mark.svg")} alt="" />
          )}

          <div className="glass node node-a">
            <span className="chip" />
            <div>
              <h4>Data</h4>
              <p>Ingest, clean & connect every source</p>
              <span className="tag">PIPELINES</span>
            </div>
          </div>
          <div className="glass node node-b">
            <span className="chip" />
            <div>
              <h4>Model</h4>
              <p>Train, evaluate & fine-tune</p>
              <span className="tag">ML · LLM</span>
            </div>
          </div>
          <div className="glass node node-c">
            <span className="chip" />
            <div>
              <h4>Action</h4>
              <p>Agents that execute & report</p>
              <span className="tag">AUTOMATION</span>
            </div>
          </div>
          <AgentConsole />
        </motion.div>
      </div>
      <a href="#capabilities" className="scroll-cue" aria-label="Scroll to capabilities">
        <span />
      </a>
    </section>
  );
}
