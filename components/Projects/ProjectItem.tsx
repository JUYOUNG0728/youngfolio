import Image from "next/image";

type ProjectItemProps = {
  project: {
    title: string;
    description: string;
    imageSrc: string;
    link: string;
  };
};

export default function ProjectItem({ project }: ProjectItemProps) {
  return (
    <div
      className="relative flex flex-col cursor-pointer gap-6 lg:gap-8"
      onClick={() => window.open(project.link, "_blank")}
    >
      <div className="w-full aspect-square relative">
        <Image
          src={project.imageSrc}
          alt={`${project.title} 썸네일`}
          fill
          className="object-cover border border-white/15 rounded-xl"
        />
      </div>
      <div className="absolute bottom-6 left-6 flex flex-col gap-2 lg:bottom-8 lg:left:8">
        <h2 className="h6">{project.title}</h2>
        <p className="body3">{project.description}</p>
      </div>
    </div>
  );
}
