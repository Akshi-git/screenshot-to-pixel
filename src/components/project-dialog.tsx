import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectArtwork } from "./portfolio-art";
export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { const dialog = ref.current; dialog?.showModal(); return () => dialog?.close(); }, []);
  return <dialog ref={ref} className="project-dialog" aria-labelledby="project-dialog-title" onCancel={onClose} onClick={e => { if(e.target === e.currentTarget) onClose(); }}>
    <div className="dialog-content"><button className="dialog-close" onClick={onClose} aria-label="Close project details"><X size={22}/></button><span className="eyebrow">{project.sample ? "ILLUSTRATIVE PROJECT · NOT COMPLETED WORK" : project.category}</span><h2 id="project-dialog-title">{project.title}</h2><p>{project.description}</p><ProjectArtwork project={project}/><div className="detail-grid">{[["The problem",project.problem],["The direction",project.solution],["My contribution",project.contribution],["Outcomes",project.outcome]].map(([title,body])=><div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div><div className="detail-stack"><h3>Technology stack</h3><p>{project.stack.length ? project.stack.join(" · ") : "Actual technologies will be added with the real project."}</p></div><div className="dialog-links">{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>}{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16}/></a>}{!project.demoUrl && !project.githubUrl && <span>Project links will appear when real work is added.</span>}</div></div>
  </dialog>;
}
