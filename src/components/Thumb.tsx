import Image from "next/image";
import type { Project } from "@/content/projects";
import { DocumentStack, Terminal } from "./visuals";

export function Thumb({ project }: { project: Project }) {
  const v = project.visual;
  if (v.kind === "laptop" || v.kind === "phone") {
    return (
      <Image
        src={v.shot.src}
        alt=""
        width={v.shot.width}
        height={v.shot.height}
        sizes="96px"
        className={v.kind === "phone" ? "thumb-phone" : "thumb-wide"}
      />
    );
  }
  if (v.kind === "terminal") return <Terminal size="thumb" />;
  return <DocumentStack size="thumb" />;
}
