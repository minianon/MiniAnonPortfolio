import { Project } from '@/types/project'
import Link from "next/link";
import Image from "next/image";

interface MasonryProjectCardProps {
  project: Project;
  className?: string;
}

export const MasonryProjectCard = ({ project, className = "" }: MasonryProjectCardProps) => {
  return (
    <Link 
      href={`/projects/${project.id}`} 
      className="group/item block w-full touch-manipulation"
      style={{ 
        WebkitTapHighlightColor: 'transparent',
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
    >
      <div 
        className={`flex flex-col gap-3 w-full p-1 bg-white dark:bg-white/10 border border-black/10 dark:border-white/5 rounded-[10px] transition-all duration-300 ease-out group-has-hover:opacity-40 group-has-hover:group-hover/item:opacity-100 group-has-hover:group-hover/item:border-black/20 group-has-hover:group-hover/item:dark:border-white/10 group-has-hover:group-hover/item:scale-[1.02] group-has-hover:group-hover/item:shadow-lg group-has-hover:group-hover/item:shadow-black/5 dark:group-has-hover:group-hover/item:shadow-black/20 ${className}`}
      >
        <div className="relative overflow-hidden rounded-md w-full aspect-4/3 bg-black/10 dark:bg-white/10 border border-black/5 dark:border-white/5 transition-all duration-300 group-has-hover:group-hover/item:border-black/10 dark:group-has-hover:group-hover/item:border-white/10">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} project cover`}
              width={1200}
              height={900}
              className="rounded-md w-full h-full object-contain transition-transform duration-300 group-has-hover:group-hover/item:scale-105"
              style={{ color: 'transparent' }}
              sizes="(max-width: 640px) 384px, (max-width: 768px) 50vw, (max-width: 1024px) 50vw, 317px"
              quality={75}
            />
          ) : (
            <div className="w-full h-full grid place-items-center bg-neutral-100 dark:bg-zinc-900 rounded-md p-6"><span className="font-[family-name:var(--font-instrument-serif)] text-2xl text-neutral-800 dark:text-neutral-100 text-center">{project.title}</span></div>
          )}
        </div>
        
        <div className="w-full px-2 pb-4">
          <span className="text-[15px] leading-7 text-black/80 group-has-hover:hover:text-black dark:text-white/80 dark:group-has-hover:hover:text-white font-medium transition-colors duration-300">
            {project.title}
          </span>
          {project.status && <span className="ml-2 text-xs text-neutral-500 dark:text-neutral-400">{project.status}</span>}
          <p className="m-0 mt-1 text-xs text-neutral-600 dark:text-neutral-400">{project.description}</p>
        </div>
      </div>
    </Link>
  );
};
