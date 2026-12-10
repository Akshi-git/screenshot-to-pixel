import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import type { Project } from "@/data/portfolio";

export function OrbitalSculpture() {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 65, damping: 22 });
  const sy = useSpring(y, { stiffness: 65, damping: 22 });
  const rotateX = useTransform(sy, [-1, 1], [9, -9]);
  const rotateY = useTransform(sx, [-1, 1], [-12, 12]);
  return <div className="sculpture" onPointerMove={e => {
    if (reduced || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width * 2 - 1);
    y.set((e.clientY - rect.top) / rect.height * 2 - 1);
  }} onPointerLeave={() => { x.set(0); y.set(0); }}>
    <div className="sculpture-halo" />
    <motion.div className="sculpture-inner" style={{ rotateX, rotateY }}>
      <svg viewBox="0 0 600 600" role="img" aria-label="Abstract interlocking metallic rings, representing technology and strategy">
        <defs>
          <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--metal-shadow)"/><stop offset=".23" stopColor="var(--metal-light)"/><stop offset=".4" stopColor="var(--metal-mid)"/><stop offset=".55" stopColor="var(--metal-shadow)"/><stop offset=".73" stopColor="var(--metal-light)"/><stop offset="1" stopColor="var(--metal-mid)"/></linearGradient>
          <linearGradient id="lime-metal" x1="0" y1="1" x2="1" y2="0"><stop stopColor="var(--lime-shadow)"/><stop offset=".45" stopColor="var(--primary)"/><stop offset=".65" stopColor="var(--lime-light)"/><stop offset="1" stopColor="var(--lime-shadow)"/></linearGradient>
        </defs>
        <g transform="translate(300 295) rotate(-32)">
          {Array.from({length: 66}, (_, i) => <ellipse key={`silver-${i}`} cx={Math.cos(i / 65 * Math.PI) * 33} cy={Math.sin(i / 65 * Math.PI) * 8} rx={171 + Math.sin(i / 65 * Math.PI) * 28} ry={101 + Math.sin(i / 65 * Math.PI) * 27} fill="none" stroke="url(#metal)" strokeWidth="2.1" transform={`rotate(${i * .17})`}/>)}
        </g>
        <g transform="translate(321 302) rotate(59)">
          {Array.from({length: 55}, (_, i) => <ellipse key={`lime-${i}`} cx={Math.cos(i / 54 * Math.PI) * 26} cy={Math.sin(i / 54 * Math.PI) * 6} rx={150 + Math.sin(i / 54 * Math.PI) * 23} ry={73 + Math.sin(i / 54 * Math.PI) * 23} fill="none" stroke="url(#lime-metal)" strokeWidth="1.7" transform={`rotate(${i * -.15})`}/>)}
        </g>
      </svg>
    </motion.div>
    <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
    <span className="sculpture-note">THINK. CONNECT. CREATE.</span>
    <span className="sculpture-coordinate">FIG. 01 — THE INTERSECTION</span>
  </div>;
}

export function ProjectArtwork({ project }: { project: Project }) {
  if (project.visual === "dashboard") return <div className="project-art dashboard-art" aria-hidden="true">
    <div className="dashboard-window"><div className="dashboard-sidebar"><b>c.</b><span>Overview</span><span>Analytics</span><span>Workspace</span><div className="sidebar-bottom">CLARITY</div></div><div className="dashboard-main"><div className="dashboard-top">Workspace overview <span>↗</span></div><div className="dashboard-welcome">A little more clarity.</div><div className="dashboard-sub">Your ideas. A fresh perspective.</div><div className="dashboard-stat-row"><div><small>OVERVIEW</small><b>At a glance</b><span className="tiny-line"/></div><div><small>FOCUS</small><b>What matters</b><span className="tiny-line short"/></div><div><small>PROGRESS</small><b>Moving forward</b><span className="tiny-line"/></div></div><div className="dashboard-chart"><div>Activity overview <span>This week ⌄</span></div><svg viewBox="0 0 420 100"><path d="M0 90L30 81L60 85L90 56L120 66L150 40L180 47L210 25L240 39L270 17L300 29L330 9L360 16L420 0" fill="none" stroke="var(--primary)" strokeWidth="2"/><path d="M0 90L30 81L60 85L90 56L120 66L150 40L180 47L210 25L240 39L270 17L300 29L330 9L360 16L420 0V100H0Z" fill="var(--primary)" opacity=".08"/></svg></div></div></div>
  </div>;
  if (project.visual === "orbit") return <div className="project-art nexus-art" aria-hidden="true"><div className="nexus-top">NEXUS <span>INTELLIGENCE, REIMAGINED.</span></div><div className="nexus-orbits"><i/><i/><i/><div className="nexus-core"/></div><div className="nexus-title">What if<span>comes next.</span></div><span className="nexus-caption">A NEW PERSPECTIVE ON POSSIBILITY ↗</span></div>;
  return <div className={`project-art ${project.visual}-art`} aria-hidden="true"><span className="concept-label">{project.visual === "strategy" ? "THE STRATEGIC VIEW" : "AN EXPLORATION"}</span><div className="concept-diagram">{[0,1,2,3].map(i=><div key={i} style={{transform:`rotate(${i * 45}deg)`}}/>)}</div><strong>{project.title}<span>Ideas, connected.</span></strong></div>;
}
