import React, { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Coffee,
  ExternalLink,
  Github,
  Heart,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { Project, RecruiterInquiry } from '../types/project';
import { ProjectBanner } from './ProjectBanner';

interface ProjectDetailModalProps {
  project: Project | null;
  isUpvoted: boolean;
  existingInquiry?: RecruiterInquiry;
  tippedAmount: number;
  onClose: () => void;
  onToggleUpvote: (id: string) => void;
  onSendTip: (projectId: string, amount: number, builderName: string) => void;
  onViewBuilderProfile: (builderId: string) => void;
  onSubmitRecruiterInquiry: (
    inquiry: Omit<RecruiterInquiry, 'id' | 'submittedAt'>
  ) => void;
}

const TIP_OPTIONS = [
  { amount: 3, label: '$3', caption: 'Espresso' },
  { amount: 10, label: '$10', caption: 'Hackathon Pizza' },
  { amount: 25, label: '$25', caption: 'API Credits' },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  isUpvoted,
  existingInquiry,
  tippedAmount,
  onClose,
  onToggleUpvote,
  onSendTip,
  onViewBuilderProfile,
  onSubmitRecruiterInquiry,
}) => {
  const [showTipPanel, setShowTipPanel] = useState(false);
  const [selectedTip, setSelectedTip] = useState<number>(10);
  const [justTipped, setJustTipped] = useState(false);

  const [showContactForm, setShowContactForm] = useState(false);
  const [recruiterName, setRecruiterName] = useState('');
  const [company, setCompany] = useState('');
  const [roleTitle, setRoleTitle] = useState('Summer Internship / New Grad SWE');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!project) return;
    setShowTipPanel(false);
    setJustTipped(false);
    setShowContactForm(false);
    setFormError('');
    setMessage(
      `Hi ${project.builderName.split(' ')[0]}, I loved seeing ${project.title} on Crafty and would love to chat about engineering opportunities on our team.`
    );
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleConfirmTip = () => {
    onSendTip(project.id, selectedTip, project.builderName);
    setJustTipped(true);
    setShowTipPanel(false);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recruiterName.trim() || !company.trim() || !email.trim()) {
      setFormError('Please fill in your name, company, and work email.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    setFormError('');
    onSubmitRecruiterInquiry({
      projectId: project.id,
      builderId: project.builderId,
      builderName: project.builderName,
      recruiterName: recruiterName.trim(),
      company: company.trim(),
      roleTitle: roleTitle.trim() || 'Engineering Role',
      email: email.trim(),
      message: message.trim(),
    });
    setShowContactForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 sm:p-6 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative my-auto w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-[#DBDBDB]"
      >
        {/* Top Close Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#EFEFEF] bg-white/95 px-6 py-3.5 backdrop-blur-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-1 rounded-md bg-[#DD2A7B]/10 px-2.5 py-1 text-xs font-semibold text-[#C13584] whitespace-nowrap">
              {project.isWinner && (
                <Award className="h-3.5 w-3.5 text-[#DD2A7B] shrink-0" aria-hidden="true" />
              )}
              {project.hackathon}
            </span>
            <span className="text-[#DBDBDB]" aria-hidden="true">
              ·
            </span>
            <span className="text-xs font-medium text-[#737373] truncate">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#737373] transition-colors hover:bg-[#EFEFEF] hover:text-[#262626] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          {/* Enlarged 16:9 Banner */}
          <div className="overflow-hidden rounded-xl border border-[#DBDBDB]">
            <ProjectBanner
              variant={project.bannerVariant}
              title={project.title}
              techStack={project.techStack}
            />
          </div>

          {/* Header & Instagram Heart Upvote */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <h2
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#262626] text-balance"
              >
                {project.title}
              </h2>
              <p className="text-base text-[#555555] leading-relaxed">{project.pitch}</p>
            </div>

            <button
              type="button"
              onClick={() => onToggleUpvote(project.id)}
              aria-pressed={isUpvoted}
              className={`inline-flex h-11 min-w-[84px] items-center justify-center gap-2 rounded-lg border px-4 text-sm font-bold tabular-nums transition-all shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3040] ${
                isUpvoted
                  ? 'border-[#FF3040]/30 bg-[#FFF0F1] text-[#FF3040]'
                  : 'border-[#DBDBDB] bg-white text-[#262626] hover:border-[#FF3040]/40 hover:bg-[#FFF5F6] hover:text-[#FF3040]'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${isUpvoted ? 'fill-[#FF3040] text-[#FF3040]' : ''}`}
                aria-hidden="true"
              />
              <span>{project.upvotes}</span>
            </button>
          </div>

          {/* Prominent Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ig-gradient-cta inline-flex h-10.5 items-center gap-2 rounded-lg px-5 text-sm font-semibold text-white shadow-xs transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] focus-visible:ring-offset-1"
            >
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Launch Live Demo</span>
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10.5 items-center gap-2 rounded-lg border border-[#DBDBDB] bg-[#EFEFEF] px-5 text-sm font-semibold text-[#262626] transition-colors hover:bg-[#E2E2E2] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#262626]"
            >
              <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>View GitHub Repo</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setShowTipPanel((prev) => !prev);
                setJustTipped(false);
              }}
              className={`inline-flex h-10.5 items-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FA7E1E] ${
                showTipPanel || tippedAmount > 0
                  ? 'border-[#FA7E1E]/40 bg-[#FFF7EE] text-[#C25500]'
                  : 'border-[#DBDBDB] bg-white text-[#262626] hover:border-[#FA7E1E]/40 hover:bg-[#FFF7EE]'
              }`}
            >
              <Coffee
                className={`h-4 w-4 shrink-0 ${
                  tippedAmount > 0 ? 'text-[#FA7E1E]' : 'text-[#FA7E1E]'
                }`}
                aria-hidden="true"
              />
              <span>
                {tippedAmount > 0
                  ? `Supported ($${tippedAmount})`
                  : 'Support / Tip Builder'}
              </span>
            </button>
          </div>

          {/* Inline Tip Drawer */}
          {showTipPanel && (
            <div className="rounded-xl border border-[#FA7E1E]/30 bg-[#FFF9F2] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#262626]">
                  <Coffee className="h-4 w-4 text-[#FA7E1E]" aria-hidden="true" />
                  <span>Fuel {project.builderName.split(' ')[0]}&apos;s next weekend build</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTipPanel(false)}
                  className="text-xs font-semibold text-[#737373] hover:text-[#262626] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {TIP_OPTIONS.map((opt) => (
                  <button
                    key={opt.amount}
                    type="button"
                    onClick={() => setSelectedTip(opt.amount)}
                    className={`rounded-lg border px-3 py-2.5 text-left transition-all cursor-pointer ${
                      selectedTip === opt.amount
                        ? 'border-[#DD2A7B] bg-white ring-1 ring-[#DD2A7B]/30'
                        : 'border-[#DBDBDB] bg-white/80 hover:bg-white'
                    }`}
                  >
                    <div className="font-display text-base font-bold text-[#262626] tabular-nums">
                      {opt.label}
                    </div>
                    <div className="text-xs text-[#737373]">{opt.caption}</div>
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={handleConfirmTip}
                  className="ig-gradient-cta inline-flex h-9.5 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-white transition-all cursor-pointer"
                >
                  <span>Send ${selectedTip} Tip</span>
                </button>
              </div>
            </div>
          )}

          {justTipped && (
            <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>
                Thanks for supporting {project.builderName}! Your builder tip was recorded.
              </span>
            </div>
          )}

          {/* Full Project Story */}
          <div className="grid grid-cols-1 gap-6 border-t border-[#EFEFEF] pt-6 md:grid-cols-12">
            <div className="md:col-span-8 space-y-2.5">
              <h3 className="font-display text-base font-bold text-[#262626]">
                Problem Solved
              </h3>
              <p className="text-[15px] leading-relaxed text-[#555555]">
                {project.problemSolved}
              </p>
            </div>

            <div className="md:col-span-4 space-y-4">
              <div>
                <h3 className="font-display text-sm font-bold text-[#262626]">
                  Tech &amp; AI Stack
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#EFEFEF] px-2.5 py-1 font-mono text-xs font-medium text-[#00376B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-[#262626]">
                  Shipped At
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#C13584]">
                  {project.hackathon}
                </p>
              </div>
            </div>
          </div>

          {/* Recruiter Action Box */}
          <div className="rounded-xl border border-[#DBDBDB] bg-[#FAFAFA] p-5 sm:p-6 space-y-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onViewBuilderProfile(project.builderId)}
                  title={`Open ${project.builderName}'s builder page`}
                  className={`shrink-0 rounded-full cursor-pointer transition-transform hover:scale-105 ${
                    project.openToHire ? 'ig-story-ring p-[2.5px]' : 'p-[2px] bg-[#DBDBDB]'
                  }`}
                >
                  <div className="rounded-full bg-white p-[2px]">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white ${project.builderAvatarColor}`}
                      aria-hidden="true"
                    >
                      {getInitials(project.builderName)}
                    </div>
                  </div>
                </button>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-[#262626]">
                      Interested in hiring {project.builderName}?
                    </h3>
                    {project.openToHire && (
                      <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        Open to Internships / Hire
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#737373] mt-0.5">
                    {project.builderRole}
                    {project.openToHire
                      ? ' · Actively reviewing internship & new-grad engineering roles.'
                      : ' · Open to connecting with builders and engineering teams.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onViewBuilderProfile(project.builderId)}
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0095F6] hover:text-[#1877F2] cursor-pointer"
                  >
                    <span>View {project.builderName.split(' ')[0]}&apos;s Builder Page &amp; Past Works →</span>
                  </button>
                </div>
              </div>

              {!existingInquiry && !showContactForm && (
                <button
                  type="button"
                  onClick={() => setShowContactForm(true)}
                  className="inline-flex h-10.5 items-center justify-center gap-2 rounded-lg bg-[#0095F6] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1877F2] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0095F6] focus-visible:ring-offset-1"
                >
                  <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Request Contact (Recruiter)</span>
                </button>
              )}
            </div>

            {/* Sent Confirmation */}
            {existingInquiry && (
              <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-white p-4 text-sm">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 text-emerald-600 shrink-0"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <div className="font-semibold text-[#262626]">
                    Contact request sent to {project.builderName}
                  </div>
                  <p className="text-[#555555]">
                    Sent on behalf of <strong>{existingInquiry.recruiterName}</strong> (
                    {existingInquiry.company}) for <strong>{existingInquiry.roleTitle}</strong>.
                    We&apos;ll forward replies to{' '}
                    <span className="font-mono text-xs text-[#262626]">
                      {existingInquiry.email}
                    </span>
                    .
                  </p>
                </div>
              </div>
            )}

            {/* Simple Recruiter Contact Request Form */}
            {showContactForm && !existingInquiry && (
              <form
                onSubmit={handleContactSubmit}
                className="space-y-3.5 rounded-xl border border-[#DBDBDB] bg-white p-4 sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#262626]">
                    <Mail className="h-4 w-4 text-[#0095F6]" aria-hidden="true" />
                    <span>Send a direct intro request</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowContactForm(false)}
                    className="text-xs font-semibold text-[#737373] hover:text-[#262626] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                {formError && (
                  <p className="rounded-lg bg-[#FFF0F1] border border-[#FF3040]/30 px-3 py-2 text-xs font-medium text-[#D62976]">
                    {formError}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="recruiter-name"
                      className="block text-xs font-semibold text-[#262626] mb-1"
                    >
                      Your Name *
                    </label>
                    <input
                      id="recruiter-name"
                      type="text"
                      value={recruiterName}
                      onChange={(e) => setRecruiterName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="h-9.5 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#0095F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0095F6]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="recruiter-company"
                      className="block text-xs font-semibold text-[#262626] mb-1"
                    >
                      Company / Team *
                    </label>
                    <input
                      id="recruiter-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Instagram, Linear, Stripe..."
                      className="h-9.5 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#0095F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0095F6]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="recruiter-email"
                      className="block text-xs font-semibold text-[#262626] mb-1"
                    >
                      Work Email *
                    </label>
                    <input
                      id="recruiter-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="h-9.5 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#0095F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0095F6]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="recruiter-role"
                      className="block text-xs font-semibold text-[#262626] mb-1"
                    >
                      Role / Opportunity
                    </label>
                    <input
                      id="recruiter-role"
                      type="text"
                      value={roleTitle}
                      onChange={(e) => setRoleTitle(e.target.value)}
                      placeholder="Summer '26 SWE Intern"
                      className="h-9.5 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#0095F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0095F6]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="recruiter-message"
                    className="block text-xs font-semibold text-[#262626] mb-1"
                  >
                    Note to Builder
                  </label>
                  <textarea
                    id="recruiter-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] p-3 text-sm text-[#262626] focus:border-[#0095F6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0095F6]/20"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex h-9.5 items-center gap-2 rounded-lg bg-[#0095F6] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1877F2] cursor-pointer"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Send Contact Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
