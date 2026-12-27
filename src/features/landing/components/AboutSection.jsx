import { useState } from 'react';
import { BookOpen, Building, ChevronRight, CircleCheck, GraduationCap, Landmark, Network, ShieldCheck } from 'lucide-react';
import Reveal from '../../../components/Common/Reveal';
import { ARCHITECTURAL_PILLARS, ROLE_TIERS } from '../../../constants/landingContent';

const HIERARCHY_FLOW = [
  { id: 'super-admin', label: 'Super Admin', tier: 'top' },
  { id: 'dean', label: 'Dean', tier: 'middle' },
  { id: 'chairperson', label: 'Chairperson', tier: 'middle' },
  { id: 'operational', label: 'Operational users', tier: 'operational' },
];

/**
 * Interactive 3-tier institutional hierarchy graphic synchronized with
 * the selected role in the Organisational Scope Explorer.
 */
function HierarchyTierGraphic({ activeRole, onSelectRole }) {
  const activeTier = activeRole.tier;
  const isTop = activeTier === 'top';
  const isMiddle = activeTier === 'middle';
  const isOperational = activeTier === 'operational';

  const tierFrameClass = (active) =>
    active
      ? 'border-primary bg-navy-2 ring-2 ring-primary/35 dark:border-brand-light dark:ring-brand-light/30'
      : 'border-slate-700/80 bg-navy/90 opacity-75 hover:opacity-100';

  const pillClass = (selected) =>
    selected
      ? 'border-brand-light bg-brand text-white'
      : 'border-slate-600/80 bg-navy text-slate-200 hover:border-slate-400 hover:text-white';

  return (
    <div
      className="rounded-xl border border-navy-2 bg-navy p-4 text-white sm:p-6"
      aria-label={`Institutional hierarchy diagram highlighting ${activeRole.tierLabel}`}
    >
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-700/70 pb-3">
        <span className="text-xs font-semibold text-slate-200">Institutional hierarchy</span>
        <span className="rounded-sm bg-primary/20 px-2 py-0.5 text-[11px] font-semibold text-brand-light">
          {activeRole.tierLabel}
        </span>
      </div>

      {/* Top Tier — University Governance */}
      <div className={`rounded-lg border p-3.5 transition-all duration-150 ease-out ${tierFrameClass(isTop)}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-btn bg-brand text-white">
              <Building className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-medium text-brand-light">Top tier</p>
              <p className="text-sm font-semibold text-white">University governance</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onSelectRole('super-admin')}
            className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${pillClass(activeRole.id === 'super-admin')}`}
          >
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Super Admin
          </button>
        </div>
      </div>

      {/* Connector: Top -> Middle */}
      <div className="flex justify-center py-1" aria-hidden="true">
        <div className={`h-5 w-0.5 transition-colors duration-150 ${isTop || isMiddle ? 'bg-brand-light' : 'bg-slate-600'}`} />
      </div>

      {/* Middle Tier — Faculty & Department Leadership */}
      <div className={`rounded-lg border p-3.5 transition-all duration-150 ease-out ${tierFrameClass(isMiddle)}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-btn bg-slate-800 text-brand-light">
              <Landmark className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-medium text-brand-light">Middle tier</p>
              <p className="text-sm font-semibold text-white">Faculty &amp; department leadership</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectRole('dean')}
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${pillClass(activeRole.id === 'dean')}`}
            >
              <Landmark className="size-3.5" aria-hidden="true" />
              Dean
            </button>
            <button
              type="button"
              onClick={() => onSelectRole('chairperson')}
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${pillClass(activeRole.id === 'chairperson')}`}
            >
              <Network className="size-3.5" aria-hidden="true" />
              Chairperson
            </button>
          </div>
        </div>
      </div>

      {/* Connector: Middle -> Operational */}
      <div className="flex justify-center py-1" aria-hidden="true">
        <div className={`h-5 w-0.5 transition-colors duration-150 ${isMiddle || isOperational ? 'bg-brand-light' : 'bg-slate-600'}`} />
      </div>

      {/* Operational Tier — Teaching & Self-Service */}
      <div className={`rounded-lg border p-3.5 transition-all duration-150 ease-out ${tierFrameClass(isOperational)}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-btn bg-slate-800 text-brand-light">
              <BookOpen className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-medium text-brand-light">Operational tier</p>
              <p className="text-sm font-semibold text-white">Academic delivery &amp; self-service</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectRole('faculty')}
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${pillClass(activeRole.id === 'faculty')}`}
            >
              <BookOpen className="size-3.5" aria-hidden="true" />
              Faculty
            </button>
            <button
              type="button"
              onClick={() => onSelectRole('student')}
              className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-semibold transition-colors duration-150 ${pillClass(activeRole.id === 'student')}`}
            >
              <GraduationCap className="size-3.5" aria-hidden="true" />
              Students &amp; alumni
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutSection() {
  const [selectedId, setSelectedId] = useState(ROLE_TIERS[0].id);
  const activeRole = ROLE_TIERS.find((r) => r.id === selectedId) ?? ROLE_TIERS[0];
  const ActiveIcon = activeRole.icon;

  return (
    <section aria-labelledby="about-title" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 1. Institutional Section Header */}
        <Reveal className="max-w-3xl">
          <span className="inline-flex items-center rounded-sm bg-primary-container px-2.5 py-1 text-xs font-semibold text-on-primary-container">
            About UniCore
          </span>
          <h2
            id="about-title"
            className="mt-3 text-[28px] font-bold leading-9 tracking-[-0.25px] text-ink sm:text-4xl sm:leading-[44px] sm:tracking-[-0.5px]"
          >
            Centralized operations for multi-department universities
          </h2>
          <p className="mt-3 text-[15px] leading-6 text-ink-muted">
            UniCore brings university leadership, faculties, departments, faculty members, and students onto one
            structured platform. Academic records, allocations, timetables, and approvals operate under clear
            organisational authority with human oversight on every consequential decision.
          </p>
        </Reveal>

        {/* 2. Core Architectural Pillars (4 compact cards) */}
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTURAL_PILLARS.map(({ icon: Icon, title, text, ai }, index) => (
            <li key={title}>
              <Reveal delay={index * 0.05} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-xl border bg-surface p-5 shadow-hairline ${
                    ai ? 'border-ai/40' : 'border-line'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`grid size-10 place-items-center rounded-btn ${
                        ai ? 'bg-ai-container text-on-ai-container' : 'bg-primary-container text-on-primary-container'
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    {ai && (
                      <span className="rounded-sm bg-ai-container px-2 py-0.5 text-xs font-semibold text-on-ai-container">
                        Advisory AI
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold leading-6 text-ink">{title}</h3>
                  <p className="mt-2 text-[13px] leading-5 text-ink-muted">{text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* 3. Organisational Scope Explorer (12-column split) */}
        <Reveal delay={0.08} className="mt-12">
          <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-hairline">
            {/* Explorer Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-elevated px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-ink">Organisational scope explorer</h3>
              </div>

              <ol className="hidden items-center gap-1 text-xs md:flex" aria-label="Authority chain">
                {HIERARCHY_FLOW.map((step, idx) => {
                  const isHighlighted =
                    step.id === activeRole.id ||
                    (step.id === 'operational' && activeRole.tier === 'operational');
                  return (
                    <li key={step.id} className="flex items-center gap-1">
                      <span
                        className={`rounded-sm px-2 py-0.5 font-medium transition-colors duration-150 ${
                          isHighlighted
                            ? 'bg-primary-container text-on-primary-container'
                            : 'text-ink-muted'
                        }`}
                      >
                        {step.label}
                      </span>
                      {idx < HIERARCHY_FLOW.length - 1 && (
                        <ChevronRight className="size-3.5 text-ink-muted" aria-hidden="true" />
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="grid lg:grid-cols-12">
              {/* Left Column (7 cols): Synchronized Hierarchy Graphic + Active Role Detail Card */}
              <div className="border-b border-line p-4 sm:p-6 lg:col-span-7 lg:border-b-0 lg:border-r">
                <HierarchyTierGraphic activeRole={activeRole} onSelectRole={setSelectedId} />

                <div
                  id={`role-panel-${activeRole.id}`}
                  role="tabpanel"
                  aria-labelledby={`role-tab-${activeRole.id}`}
                  className="mt-5 rounded-xl border border-line bg-surface-elevated p-4 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-btn bg-secondary text-on-secondary">
                        <ActiveIcon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="text-base font-semibold text-ink">{activeRole.title}</h4>
                        <p className="text-[13px] font-medium text-primary">{activeRole.scope}</p>
                      </div>
                    </div>
                    <span className="rounded-sm border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink-muted">
                      {activeRole.tierLabel}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-ink-muted">{activeRole.summary}</p>

                  <ul className="mt-4 space-y-2.5 border-t border-line pt-4">
                    {activeRole.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm leading-5 text-ink">
                        <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column (5 cols): Role Selector */}
              <div className="flex flex-col justify-between p-4 sm:p-6 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold text-ink-muted">Select institutional role</p>
                  <p className="mt-1 text-[13px] leading-5 text-ink-muted">
                    Choose a role to inspect its tier, operational scope, and responsibilities.
                  </p>

                  <div role="tablist" aria-label="University roles" className="mt-4 space-y-2.5">
                    {ROLE_TIERS.map((role) => {
                      const Icon = role.icon;
                      const isSelected = role.id === activeRole.id;
                      return (
                        <button
                          key={role.id}
                          id={`role-tab-${role.id}`}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          aria-controls={`role-panel-${role.id}`}
                          onClick={() => setSelectedId(role.id)}
                          className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors duration-150 ease-out ${
                            isSelected
                              ? 'border-primary bg-primary-container text-on-primary-container'
                              : 'border-line bg-surface text-ink-muted hover:border-primary/50 hover:bg-surface-elevated hover:text-ink'
                          }`}
                        >
                          <span
                            className={`grid size-9 shrink-0 place-items-center rounded-btn transition-colors duration-150 ${
                              isSelected ? 'bg-primary text-on-primary' : 'bg-surface-elevated text-ink-muted'
                            }`}
                          >
                            <Icon className="size-4" aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block text-sm font-semibold ${
                                isSelected ? 'text-on-primary-container' : 'text-ink'
                              }`}
                            >
                              {role.title}
                            </span>
                            <span
                              className={`block truncate text-xs ${
                                isSelected ? 'text-on-primary-container/80' : 'text-ink-muted'
                              }`}
                            >
                              {role.scope}
                            </span>
                          </span>
                          <ChevronRight
                            className={`size-4 shrink-0 transition-transform duration-150 ${
                              isSelected ? 'translate-x-0.5 text-primary' : 'text-ink-muted'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-6 rounded-lg border border-line bg-surface-elevated p-3.5 text-xs leading-5 text-ink-muted">
                  Institutional titles and delegated approvals are configurable. UI visibility is a convenience only —
                  backend APIs enforce permissions, faculty scope, department scope, and record ownership.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
