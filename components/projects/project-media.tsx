import Image from "next/image";
import { ProjectCover } from "@/components/ui/project-cover";

type MediaProject = {
  name: string;
  tone: number;
  image?: string;
  logo?: string;
  logoOnDark?: boolean;
};

export function ProjectMedia({
  project,
  priority = false,
  variant = 0,
}: {
  project: MediaProject;
  priority?: boolean;
  variant?: number;
}) {
  if (project.logo && variant === 0) {
    return (
      <div
        className={`absolute inset-0 flex items-center justify-center p-8 ${project.logoOnDark ? "bg-navy" : "bg-paper"}`}
      >
        <Image
          src={project.logo}
          alt=""
          width={270}
          height={100}
          className="max-h-16 w-auto max-w-[78%] object-contain"
        />
      </div>
    );
  }

  if (project.image && variant === 0) {
    return (
      <Image
        src={project.image}
        alt={`${project.name} project`}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover"
      />
    );
  }

  return <ProjectCover name={project.name} tone={project.tone} variant={variant} />;
}
