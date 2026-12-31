import React, { useEffect, useState } from 'react';
import { Briefcase, Building2, Plus, Rocket, User, X } from 'lucide-react';
import { BANNER_PRESETS, SUGGESTED_TECH_TAGS } from '../data/mockProjects';
import {
  BannerVariant,
  BuilderProfile,
  BuilderTeam,
  ProjectCategory,
  SubmitBuildPayload,
} from '../types/project';
import { ProjectBanner } from './ProjectBanner';

interface SubmitBuildModalProps {
  isOpen: boolean;
  teams: BuilderTeam[];
  prefilledBuilder?: BuilderProfile | null;
  prefilledHackathon?: string | null;
  prefilledTeamId?: string | null;
  onClose: () => void;
  onSubmitBuild: (payload: SubmitBuildPayload) => void;
}

const BUILD_CATEGORIES: ProjectCategory[] = [
  'AI Agents',
  'Hackathon Winners',
  'Developer Tools',
  'Fun & Games',
];

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export const SubmitBuildModal: React.FC<SubmitBuildModalProps> = ({
  isOpen,
  teams,
  prefilledBuilder,
  prefilledHackathon,
  prefilledTeamId,
  onClose,
  onSubmitBuild,
}) => {
  const [title, setTitle] = useState('');
  const [pitch, setPitch] = useState('');
  const [problemSolved, setProblemSolved] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('AI Agents');
  const [hackathon, setHackathon] = useState('');
  const [teamId, setTeamId] = useState('');
  const [shippedLabel, setShippedLabel] = useState('Dec 2026');
  const [techInput, setTechInput] = useState('');
  const [techStack, setTechStack] = useState<string[]>(['Gemini API', 'React']);
  const [builderName, setBuilderName] = useState('');
  const [builderRole, setBuilderRole] = useState('');
  const [openToHire, setOpenToHire] = useState(true);
  const [bannerVariant, setBannerVariant] = useState<BannerVariant>('sunset-play');
  const [error, setError] = useState('');

  const prefilledTeam = prefilledTeamId
    ? teams.find((t) => t.id === prefilledTeamId)
    : undefined;

  useEffect(() => {
    if (!isOpen) return;
    if (prefilledBuilder) {
      setBuilderName(prefilledBuilder.name);
      setBuilderRole(prefilledBuilder.role);
      setOpenToHire(prefilledBuilder.openToHire);
    } else {
      setBuilderName('');
      setBuilderRole('');
      setOpenToHire(true);
    }
    setHackathon(prefilledHackathon || '');
    setTeamId(prefilledTeamId || '');
    setError('');
  }, [isOpen, prefilledBuilder, prefilledHackathon, prefilledTeamId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const addTag = (rawTag: string) => {
    const clean = rawTag.trim();
    if (!clean) return;
    if (!techStack.some((t) => t.toLowerCase() === clean.toLowerCase())) {
      setTechStack((prev) => [...prev, clean]);
    }
    setTechInput('');
  };

  const removeTag = (tagToRemove: string) => {
    setTechStack((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleTechKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(techInput);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalTags = [...techStack];
    if (techInput.trim()) {
      techInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((tag) => {
          if (!finalTags.some((existing) => existing.toLowerCase() === tag.toLowerCase())) {
            finalTags.push(tag);
          }
        });
    }

    if (!title.trim() || !pitch.trim() || !builderName.trim()) {
      setError('Please enter a project title, 1-line pitch, and your builder name.');
      return;
    }

    if (!demoUrl.trim() || !githubUrl.trim()) {
      setError('Please include both a Live Demo URL and a GitHub Repo URL.');
      return;
    }

    setError('');
    onSubmitBuild({
      title: title.trim(),
      pitch: pitch.trim(),
      problemSolved:
        problemSolved.trim() ||
        `${pitch.trim()} Built rapidly to solve a real workflow bottleneck with a clean prototype ready to test live.`,
      demoUrl: normalizeUrl(demoUrl),
      githubUrl: normalizeUrl(githubUrl),
      category,
      hackathon: hackathon.trim() || 'Weekend Vibe Ship',
      techStack: finalTags.length > 0 ? finalTags : ['React', 'TypeScript'],
      builderId: prefilledBuilder?.id,
      builderName: builderName.trim(),
      builderRole: builderRole.trim() || 'Student & Indie Builder',
      openToHire,
      bannerVariant,
      shippedLabel: shippedLabel.trim() || 'Dec 2026',
      teamId: teamId || undefined,
    });

    setTitle('');
    setPitch('');
    setProblemSolved('');
    setDemoUrl('');
    setGithubUrl('');
    setCategory('AI Agents');
    setHackathon('');
    setTeamId('');
    setShippedLabel('Dec 2026');
    setTechInput('');
    setTechStack(['Gemini API', 'React']);
    setBannerVariant('sunset-play');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative my-auto w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-[#DBDBDB]"
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#EFEFEF] bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div>
            <h2
              id="submit-modal-title"
              className="font-display text-xl font-extrabold tracking-tight text-[#262626]"
            >
              {prefilledBuilder
                ? `Add Past Build for ${prefilledBuilder.name}`
                : 'Create New Build Post'}
            </h2>
            <p className="text-xs text-[#737373] mt-0.5">
              {prefilledBuilder
                ? `This work will be stored permanently on @${prefilledBuilder.handle}'s builder page and gallery.`
                : 'Share your hackathon prototype or weekend app directly to the live gallery.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close submit modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#737373] transition-colors hover:bg-[#EFEFEF] hover:text-[#262626] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-5">
          {prefilledBuilder && (
            <div className="flex items-center gap-2.5 rounded-xl border border-[#DD2A7B]/25 bg-[#FFF5F8] px-3.5 py-2.5 text-xs font-medium text-[#262626]">
              <User className="h-4 w-4 text-[#DD2A7B] shrink-0" aria-hidden="true" />
              <span>
                Saving directly to <strong>{prefilledBuilder.name}</strong>&apos;s builder
                archive (<span className="font-mono">@{prefilledBuilder.handle}</span>).
              </span>
            </div>
          )}

          {prefilledTeam && (
            <div className="flex items-center gap-2.5 rounded-xl border border-[#0095F6]/25 bg-[#F0F8FF] px-3.5 py-2.5 text-xs font-medium text-[#262626]">
              <Building2 className="h-4 w-4 text-[#0095F6] shrink-0" aria-hidden="true" />
              <span>
                Tagging this build under <strong>{prefilledTeam.name}</strong> ({prefilledTeam.type}).
              </span>
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-[#FF3040]/30 bg-[#FFF0F1] px-4 py-3 text-sm font-medium text-[#D62976]">
              {error}
            </div>
          )}

          {/* Live Banner Preview + Theme Picker */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#262626]">
                Card Preview Banner
              </span>
              <div className="flex items-center gap-1.5">
                {BANNER_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setBannerVariant(preset.id)}
                    title={preset.label}
                    aria-label={`Select ${preset.label} banner theme`}
                    className={`h-6 w-6 rounded-full bg-gradient-to-br ${preset.swatchClass} transition-transform cursor-pointer ${
                      bannerVariant === preset.id
                        ? 'ring-2 ring-[#DD2A7B] ring-offset-2 scale-105'
                        : 'opacity-75 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="max-w-sm overflow-hidden rounded-xl border border-[#DBDBDB]">
              <ProjectBanner
                variant={bannerVariant}
                title={title || 'Your Project Title'}
                techStack={techStack}
              />
            </div>
          </div>

          {/* Title & Category */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <label
                htmlFor="build-title"
                className="block text-xs font-semibold text-[#262626] mb-1.5"
              >
                Project Title *
              </label>
              <input
                id="build-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. PromptCanvas"
                className="h-10 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3.5 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
              />
            </div>

            <div className="sm:col-span-5">
              <label
                htmlFor="build-category"
                className="block text-xs font-semibold text-[#262626] mb-1.5"
              >
                Category *
              </label>
              <select
                id="build-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="h-10 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
              >
                {BUILD_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 1-Line Pitch */}
          <div>
            <label
              htmlFor="build-pitch"
              className="block text-xs font-semibold text-[#262626] mb-1.5"
            >
              1-line Pitch *
            </label>
            <input
              id="build-pitch"
              type="text"
              maxLength={140}
              value={pitch}
              onChange={(e) => setPitch(e.target.value)}
              placeholder="Explain what your app does in one crisp sentence."
              className="h-10 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3.5 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
            />
          </div>

          {/* Problem Solved (Optional Story) */}
          <div>
            <label
              htmlFor="build-story"
              className="block text-xs font-semibold text-[#262626] mb-1.5"
            >
              Problem Solved <span className="font-normal text-[#8E8E8E]">(optional)</span>
            </label>
            <textarea
              id="build-story"
              rows={2}
              value={problemSolved}
              onChange={(e) => setProblemSolved(e.target.value)}
              placeholder="What inspired this build and how does it work under the hood?"
              className="w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] p-3 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
            />
          </div>

          {/* Live Demo URL & GitHub URL */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="build-demo"
                className="block text-xs font-semibold text-[#262626] mb-1.5"
              >
                Live Demo URL *
              </label>
              <input
                id="build-demo"
                type="text"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                placeholder="https://my-build.vercel.app"
                className="h-10 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3.5 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
              />
            </div>

            <div>
              <label
                htmlFor="build-github"
                className="block text-xs font-semibold text-[#262626] mb-1.5"
              >
                GitHub URL *
              </label>
              <input
                id="build-github"
                type="text"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/you/project"
                className="h-10 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3.5 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
              />
            </div>
          </div>

          {/* Hackathon Name, Shipped Month & Tech Stack */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label
                htmlFor="build-hackathon"
                className="block text-xs font-semibold text-[#262626] mb-1.5"
              >
                Hackathon / Sprint
              </label>
              <input
                id="build-hackathon"
                type="text"
                value={hackathon}
                onChange={(e) => setHackathon(e.target.value)}
                placeholder="e.g. IIT Hackathon '26"
                className="h-10 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3.5 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
              />
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="build-shipped-date"
                className="block text-xs font-semibold text-[#262626] mb-1.5"
              >
                Shipped Date
              </label>
              <input
                id="build-shipped-date"
                type="text"
                value={shippedLabel}
                onChange={(e) => setShippedLabel(e.target.value)}
                placeholder="Oct 2026"
                className="h-10 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
              />
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="build-tech"
                className="block text-xs font-semibold text-[#262626] mb-1.5"
              >
                Tech / AI Stack
              </label>
              <div className="flex gap-1.5">
                <input
                  id="build-tech"
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={handleTechKeyDown}
                  placeholder="Add & Enter"
                  className="h-10 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
                />
                <button
                  type="button"
                  onClick={() => addTag(techInput)}
                  aria-label="Add tech tag"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DBDBDB] bg-[#EFEFEF] text-[#262626] hover:bg-[#E2E2E2] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active & Suggested Tech Tags */}
          <div className="space-y-2">
            {techStack.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-md bg-[#DD2A7B]/10 border border-[#DD2A7B]/20 px-2.5 py-1 font-mono text-xs font-medium text-[#C13584]"
                  >
                    <span>{tag}</span>
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      aria-label={`Remove ${tag}`}
                      className="text-[#DD2A7B] hover:text-[#262626] cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-[#8E8E8E] mr-1">Quick add:</span>
              {SUGGESTED_TECH_TAGS.filter((t) => !techStack.includes(t))
                .slice(0, 6)
                .map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => addTag(tag)}
                    className="rounded-md border border-[#DBDBDB] bg-white px-2 py-0.5 font-mono text-[11px] text-[#555555] transition-colors hover:border-[#DD2A7B]/50 hover:text-[#C13584] cursor-pointer"
                  >
                    + {tag}
                  </button>
                ))}
            </div>
          </div>

          {/* Builder Details */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="builder-name"
                className="block text-xs font-semibold text-[#262626] mb-1.5"
              >
                Builder Name *
              </label>
              <input
                id="builder-name"
                type="text"
                value={builderName}
                onChange={(e) => setBuilderName(e.target.value)}
                readOnly={Boolean(prefilledBuilder)}
                placeholder="e.g. Jordan Kim"
                className={`h-10 w-full rounded-lg border border-[#DBDBDB] px-3.5 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20 ${
                  prefilledBuilder ? 'bg-[#EFEFEF] text-[#555555]' : 'bg-[#FAFAFA]'
                }`}
              />
            </div>
            <div>
              <label
                htmlFor="builder-role"
                className="block text-xs font-semibold text-[#262626] mb-1.5"
              >
                School or Indie Title <span className="font-normal text-[#8E8E8E]">(optional)</span>
              </label>
              <input
                id="builder-role"
                type="text"
                value={builderRole}
                onChange={(e) => setBuilderRole(e.target.value)}
                placeholder="e.g. CS Junior · Waterloo"
                className="h-10 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3.5 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
              />
            </div>
          </div>

          {/* Team / University Club Affiliation */}
          <div>
            <label
              htmlFor="build-team"
              className="block text-xs font-semibold text-[#262626] mb-1.5"
            >
              Builder Team or University Club{' '}
              <span className="font-normal text-[#8E8E8E]">(optional)</span>
            </label>
            <select
              id="build-team"
              value={teamId}
              onChange={(e) => setTeamId(e.target.value)}
              className="h-10 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
            >
              <option value="">Independent / Solo Build</option>
              {teams.map((team) => (
                <option key={team.id} value={team.id}>
                  {team.name} · {team.type}
                </option>
              ))}
            </select>
          </div>

          {/* Open to Internships / Hire Checkbox */}
          <label
            htmlFor="open-to-hire-checkbox"
            className={`flex items-start gap-3 rounded-xl border p-4 transition-colors cursor-pointer ${
              openToHire
                ? 'border-[#DD2A7B]/35 bg-gradient-to-r from-[#FFF8EE] via-[#FFF2F7] to-[#F7F2FF]'
                : 'border-[#DBDBDB] bg-[#FAFAFA] hover:border-[#BDBDBD]'
            }`}
          >
            <input
              id="open-to-hire-checkbox"
              type="checkbox"
              checked={openToHire}
              onChange={(e) => setOpenToHire(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#DBDBDB] text-[#DD2A7B] focus:ring-[#DD2A7B] cursor-pointer"
            />
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#262626]">
                <Briefcase className="h-4 w-4 text-[#DD2A7B] shrink-0" aria-hidden="true" />
                <span>Open to Internships / Hire</span>
              </div>
              <p className="text-xs text-[#555555]">
                Adds an Instagram Story ring to your avatar, an &ldquo;Open to Hire&rdquo; badge,
                and highlights your build in Recruiter Mode.
              </p>
            </div>
          </label>

          {/* Footer Submit Buttons */}
          <div className="flex items-center justify-end gap-3 border-t border-[#EFEFEF] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10.5 rounded-lg border border-[#DBDBDB] px-4 text-sm font-semibold text-[#262626] transition-colors hover:bg-[#FAFAFA] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="ig-gradient-cta inline-flex h-10.5 items-center gap-2 rounded-lg px-5 text-sm font-semibold text-white shadow-xs transition-all active:scale-[0.98] cursor-pointer"
            >
              <Rocket className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{prefilledBuilder ? 'Store on Builder Page' : 'Publish to Gallery'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
