import Image from "next/image";
import type { Project } from "@/content/projects";

export function Thumb({ project }: { project: Project }) {
  const m = project.mark;
  if (m.kind === "logo") {
    return (
      <span className="mark" style={{ background: m.bg }}>
        <Image src={m.src} alt="" width={m.width} height={m.height} sizes="120px" />
      </span>
    );
  }
  if (m.kind === "monogram") {
    return (
      <span className="mark mark-mono" style={{ background: "#fff" }}>
        <span style={{ background: m.bg, color: m.color }}>{m.text}</span>
      </span>
    );
  }
  return (
    <span className="mark mark-term">
      <span>&gt;_</span>
    </span>
  );
}
