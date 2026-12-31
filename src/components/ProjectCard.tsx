import React from 'react';
import { Award, Briefcase, ExternalLink, Github, Heart } from 'lucide-react';
import { BuilderTeam, Project } from '../types/project';
import { ProjectBanner } from './ProjectBanner';

interface ProjectCardProps {
  project: Project;
  team?: BuilderTeam;
  isUpvoted: boolean;
  recruiterMode: boolean;
  onToggleUpvote: (id: string) => void;
  onSelect: (project: Project) => void;
  onSelectBuilder?: (builderId: string) => void;
  onSelectTeam?: (teamId: string) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  team,
  isUpvoted,
  recruiterMode,
  onToggleUpvote,
  onSelect,
  onSelectBuilder,
  onSelectTeam,
}) => {
  const isRecruiterHighlight = recruiterMode && project.openToHire;
  const isRecruiterDimmed = recruiterMode && !project.openToHire;

  return (
    <article
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${project.title} by ${project.builderName}`}
      className={`group relative flex flex-col overflow-hidden rounded-xl bg-white transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] ${
        isRecruiterHighlight
          ? 'border border-[#DD2A7B]/70 ring-2 ring-[#DD2A7B]/20 shadow-md hover:-translate-y-0.5 hover:shadow-lg'
          : 'border border-[#DBDBDB] hover:-translate-y-0.5 hover:border-[#BDBDBD] hover:shadow-md'
      } ${isRecruiterDimmed ? 'opacity-55 hover:opacity-100' : ''}`}
    >
      {/* Instagram Post Header: Clickable Builder Avatar (with Story Ring) + Name + Open to Hire */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-3 border-b border-[#EFEFEF]">
        {onSelectBuilder ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectBuilder(project.builderId);
            }}
            title={`View ${project.builderName}'s builder page`}
            className="flex items-center gap-2.5 min-w-0 text-left group/builder cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0095F6] rounded-md"
          >
            <div
              className={`shrink-0 rounded-full ${
                project.openToHire ? 'ig-story-ring p-[2px]' : 'p-[2px] bg-[#DBDBDB]'
              }`}
            >
              <div className="rounded-full bg-white p-[1.5px]">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white ${project.builderAvatarColor}`}
                  aria-hidden="true"
                >
                  {getInitials(project.builderName)}
                </div>
              </div>
            </div>

            <div className="min-w-0 leading-tight">
              <div className="text-xs font-bold text-[#262626] group-hover/builder:text-[#0095F6] truncate transition-colors">
                {project.builderName}
              </div>
              <div className="text-[11px] text-[#737373] truncate">{project.builderRole}</div>
            </div>
          </button>
        ) : (
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`shrink-0 rounded-full ${
                project.openToHire ? 'ig-story-ring p-[2px]' : 'p-[2px] bg-[#DBDBDB]'
              }`}
            >
              <div className="rounded-full bg-white p-[1.5px]">
                <div
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white ${project.builderAvatarColor}`}
                  aria-hidden="true"
                >
                  {getInitials(project.builderName)}
                </div>
              </div>
            </div>

            <div className="min-w-0 leading-tight">
              <div className="text-xs font-bold text-[#262626] truncate">
                {project.builderName}
              </div>
              <div className="text-[11px] text-[#737373] truncate">
                {project.shippedLabel || project.builderRole}
              </div>
            </div>
          </div>
        )}

        {project.openToHire && (
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 whitespace-nowrap shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>Open to Hire</span>
          </span>
        )}
      </div>

      {/* 16:9 Visual Preview Banner + Hover Quick Actions */}
      <div className="relative overflow-hidden border-b border-[#EFEFEF]">
        <div className="transition-transform duration-300 ease-out group-hover:scale-[1.02]">
          <ProjectBanner
            variant={project.bannerVariant}
            title={project.title}
            techStack={project.techStack}
          />
        </div>

        {/* Recruiter Mode Spotlight Tag */}
        {isRecruiterHighlight && (
          <div className="ig-gradient-cta absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
            <Briefcase className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Open to Internships / Hire</span>
          </div>
        )}

        {/* Quick-Action Overlay on Hover / Focus */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end gap-2 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-lg bg-white px-2.5 text-xs font-semibold text-[#262626] shadow-sm transition-colors hover:bg-[#FAFAFA] hover:text-[#0095F6] whitespace-nowrap"
          >
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Launch Demo</span>
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#262626]/90 px-2.5 text-xs font-semibold text-white shadow-sm ring-1 ring-white/15 transition-colors hover:bg-black whitespace-nowrap"
          >
            <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        {/* Action Row: Clean Unboxed Hackathon · Category + Upvote */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0 text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-[#C13584] truncate">
              {project.isWinner && (
                <Award className="h-3 w-3 text-[#DD2A7B] shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">{project.hackathon}</span>
            </span>
            <span className="text-[#C7C7C7]" aria-hidden="true">
              ·
            </span>
            <span className="font-medium text-[#737373] whitespace-nowrap">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleUpvote(project.id);
            }}
            aria-pressed={isUpvoted}
            aria-label={`${isUpvoted ? 'Remove upvote from' : 'Upvote'} ${project.title}. Current upvotes: ${project.upvotes}`}
            className={`inline-flex h-8 min-w-[52px] items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-bold tabular-nums transition-all shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3040] ${
              isUpvoted
                ? 'border-[#FF3040]/30 bg-[#FFF0F1] text-[#FF3040]'
                : 'border-[#DBDBDB] bg-white text-[#262626] hover:border-[#FF3040]/40 hover:bg-[#FFF5F6] hover:text-[#FF3040]'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 transition-transform ${
                isUpvoted ? 'fill-[#FF3040] text-[#FF3040] scale-110' : ''
              }`}
              aria-hidden="true"
            />
            <span>{project.upvotes}</span>
          </button>
        </div>

        {/* Title & 1-Line Pitch */}
        <h3 className="mt-2.5 font-display text-[17px] font-bold tracking-tight text-[#262626] group-hover:text-[#C13584] transition-colors">
          {project.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[#555555] line-clamp-2">
          {project.pitch}
        </p>

        {/* Quiet Tech Stack & Optional Team Attribution */}
        <div className="mt-auto pt-3.5 flex items-center justify-between gap-2 text-xs font-medium text-[#00376B]">
          <div className="flex items-center gap-1.5 truncate">
            {project.techStack.slice(0, 3).map((tech, index) => (
              <React.Fragment key={tech}>
                {index > 0 && (
                  <span className="text-[#DBDBDB]" aria-hidden="true">
                    ·
                  </span>
                )}
                <span className="truncate font-mono text-[11.5px]">{tech}</span>
              </React.Fragment>
            ))}
            {project.techStack.length > 3 && (
              <span className="text-[#8E8E8E] font-mono text-[11px]">
                +{project.techStack.length - 3}
              </span>
            )}
          </div>
          {team && onSelectTeam ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTeam(team.id);
              }}
              className="text-[11px] font-semibold text-[#737373] hover:text-[#0095F6] transition-colors truncate max-w-[125px] shrink-0 cursor-pointer"
              title={`View ${team.name}`}
            >
              {team.name}
            </button>
          ) : project.shippedLabel ? (
            <span className="font-mono text-[10.5px] text-[#8E8E8E] shrink-0">
              {project.shippedLabel}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
};
