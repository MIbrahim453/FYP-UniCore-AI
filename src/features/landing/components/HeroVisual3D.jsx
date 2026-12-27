import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { BookOpen, CalendarDays, CircleCheck, Landmark, Network, Sparkles } from 'lucide-react';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';

/**
 * Interactive 3D isometric hero visual designed specifically for UniCore.
 * Depicts UniCore's multi-department university architecture:
 *  - Extruded 3D isometric University Core pavilion on a layered institutional base
 *  - Surrounding 3D Faculty & Department towers linked by academic data conduits
 *  - Floating violet AI Advisory Core (#7C3AED) hovering above the central hub
 *  - Elevated Z-depth UniCore cards for AI Lecturer Allocation, Timetables,
 *    Role Hierarchy, and Traceable Document Approvals
 * Follows unicore_design_system.md & ANTIGRAVITY.md (zero fake stats or accuracy claims).
 */
export default function HeroVisual3D() {
  const containerRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);
  const floatShiftX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const floatShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handlePointerMove = (event) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto h-[360px] w-full max-w-[580px] select-none min-[420px]:h-[430px] sm:h-[480px]"
      style={{ perspective: 1150 }}
      role="img"
      aria-label="Interactive 3D isometric illustration of UniCore: a central university building connected to faculty and department towers beneath an advisory AI core, surrounded by academic workflow cards."
    >
      <motion.div
        style={reducedMotion ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-full w-full"
      >
        {/* Subtle depth shadow under the floating 3D platform */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[56%] h-52 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl dark:bg-primary/25"
        />

        {/* 3D Isometric University Campus & Multi-Department Architecture */}
        <svg
          viewBox="0 0 560 460"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="uc-slab-top" x1="120" y1="220" x2="440" y2="350" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D3557" />
              <stop offset="100%" stopColor="#142B4A" />
            </linearGradient>
            <linearGradient id="uc-blue-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="uc-white-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E2E8F0" />
            </linearGradient>
            <linearGradient id="uc-ai-crystal" x1="255" y1="74" x2="305" y2="132" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="55%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
            <linearGradient id="uc-ai-beam" x1="280" y1="122" x2="280" y2="215" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Ground isometric grid rings */}
          <polygon
            points="280,192 486,296 280,400 74,296"
            stroke="#2563EB"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="4 5"
          />

          {/* Base 3D Isometric Institutional Platform (extruded slab) */}
          <g>
            {/* Bottom shadow slab */}
            <polygon points="280,224 446,308 280,392 114,308" fill="#0B1220" fillOpacity="0.22" transform="translate(0 16)" />
            {/* Left extruded wall */}
            <polygon points="114,308 280,392 280,410 114,326" fill="#142B4A" />
            {/* Right extruded wall */}
            <polygon points="446,308 280,392 280,410 446,326" fill="#0F1F36" />
            {/* Top deck */}
            <polygon points="280,224 446,308 280,392 114,308" fill="url(#uc-slab-top)" stroke="#60A5FA" strokeOpacity="0.45" strokeWidth="1.2" />
            {/* Inner deck trim line */}
            <polygon points="280,236 426,308 280,380 134,308" stroke="#60A5FA" strokeOpacity="0.24" strokeWidth="1" fill="none" />
          </g>

          {/* Connecting isometric academic data conduits on the deck */}
          <g stroke="#60A5FA" strokeWidth="1.6" strokeOpacity="0.75">
            <polyline points="280,295 198,295 178,305" />
            <polyline points="280,295 362,295 382,305" />
            <polyline points="280,315 280,356" />
            <polyline points="280,275 280,248" />
          </g>
          <circle cx="178" cy="305" r="3" fill="#60A5FA" />
          <circle cx="382" cy="305" r="3" fill="#60A5FA" />
          <circle cx="280" cy="356" r="3" fill="#60A5FA" />

          {/* Left 3D Faculty Building Block (Department A) */}
          <g transform="translate(152 260)">
            {/* Left wall */}
            <polygon points="0,18 34,35 34,70 0,53" fill="#2563EB" />
            {/* Right wall */}
            <polygon points="68,18 34,35 34,70 68,53" fill="#1D3557" />
            {/* Roof */}
            <polygon points="34,1 68,18 34,35 0,18" fill="url(#uc-white-top)" stroke="#60A5FA" strokeWidth="0.9" />
            {/* Window strips */}
            <line x1="8" y1="30" x2="26" y2="39" stroke="#DBEAFE" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="8" y1="40" x2="26" y2="49" stroke="#DBEAFE" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="42" y1="39" x2="60" y2="30" stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="42" y1="49" x2="60" y2="40" stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Right 3D Faculty Building Block (Department B) */}
          <g transform="translate(340 260)">
            {/* Left wall */}
            <polygon points="0,18 34,35 34,70 0,53" fill="#2563EB" />
            {/* Right wall */}
            <polygon points="68,18 34,35 34,70 68,53" fill="#1D3557" />
            {/* Roof */}
            <polygon points="34,1 68,18 34,35 0,18" fill="url(#uc-white-top)" stroke="#60A5FA" strokeWidth="0.9" />
            {/* Window strips */}
            <line x1="8" y1="30" x2="26" y2="39" stroke="#DBEAFE" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="8" y1="40" x2="26" y2="49" stroke="#DBEAFE" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="42" y1="39" x2="60" y2="30" stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="42" y1="49" x2="60" y2="40" stroke="#60A5FA" strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Back-Center 3D Academic Administration Tower */}
          <g transform="translate(248 190)">
            <polygon points="0,16 32,32 32,74 0,58" fill="#1D3557" />
            <polygon points="64,16 32,32 32,74 64,58" fill="#142B4A" />
            <polygon points="32,0 64,16 32,32 0,16" fill="url(#uc-blue-top)" stroke="#93C5FD" strokeWidth="0.9" />
          </g>

          {/* Central 3D Isometric University Hall (Classical-Modern Academic Core) */}
          <g transform="translate(216 208)">
            {/* Stepped plinth */}
            <polygon points="64,90 128,122 64,154 0,122" fill="#E2E8F0" />
            <polygon points="0,122 64,154 64,162 0,130" fill="#94A3B8" />
            <polygon points="128,122 64,154 64,162 128,130" fill="#475569" />

            {/* Main hall body */}
            <polygon points="10,74 64,101 64,148 10,121" fill="#F8FAFC" />
            <polygon points="118,74 64,101 64,148 118,121" fill="#CBD5E1" />

            {/* Front facade columns (left face) */}
            <line x1="22" y1="86" x2="22" y2="124" stroke="#142B4A" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="35" y1="93" x2="35" y2="131" stroke="#142B4A" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="48" y1="99" x2="48" y2="137" stroke="#142B4A" strokeWidth="3.5" strokeLinecap="round" />

            {/* Side facade architectural bays (right face) */}
            <rect x="76" y="102" width="10" height="14" rx="1.5" fill="#1D3557" transform="skewY(-26) translate(0 42)" />
            <rect x="94" y="102" width="10" height="14" rx="1.5" fill="#1D3557" transform="skewY(-26) translate(0 42)" />

            {/* Cornice & flat modern academic roof */}
            <polygon points="64,45 122,74 64,103 6,74" fill="url(#uc-blue-top)" stroke="#DBEAFE" strokeWidth="1.1" />
            <polygon points="6,74 64,103 64,109 6,80" fill="#1D3557" />
            <polygon points="122,74 64,103 64,109 122,80" fill="#142B4A" />

            {/* Elevated roof skylight */}
            <polygon points="64,56 96,72 64,88 32,72" fill="#FFFFFF" fillOpacity="0.92" />
            <polygon points="64,61 86,72 64,83 42,72" fill="#2563EB" fillOpacity="0.22" />
          </g>

          {/* Soft vertical column of light from the Advisory AI Core onto the University Hall */}
          <polygon points="262,126 298,126 318,246 242,246" fill="url(#uc-ai-beam)" />

          {/* Floating 3D Advisory AI Core Octahedron (#7C3AED strictly for AI) */}
          <g>
            {/* Outer orbital ring */}
            <ellipse
              cx="280"
              cy="104"
              rx="42"
              ry="15"
              transform="rotate(-12 280 104)"
              stroke="#A78BFA"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            {/* Top-left facet */}
            <polygon points="280,68 256,104 280,114" fill="#A78BFA" />
            {/* Top-right facet */}
            <polygon points="280,68 304,104 280,114" fill="#7C3AED" />
            {/* Bottom-left facet */}
            <polygon points="280,140 256,104 280,114" fill="#6D28D9" />
            {/* Bottom-right facet */}
            <polygon points="280,140 304,104 280,114" fill="#4C1D95" />
            {/* Crisp crystal edge */}
            <polygon points="280,68 304,104 280,140 256,104" stroke="#E9D5FF" strokeOpacity="0.7" strokeWidth="1" fill="none" />
          </g>
        </svg>

        {/* Top-Left Floating Card — AI Lecturer Allocation (Advisory) */}
        <motion.div
          style={reducedMotion ? undefined : { x: floatShiftX, y: floatShiftY, transform: 'translateZ(62px)' }}
          className="absolute left-0 top-[2%] z-20 w-[220px] rounded-xl border border-line bg-surface/95 p-3 shadow-pop backdrop-blur-sm min-[420px]:top-[4%] min-[420px]:w-[236px] min-[420px]:p-3.5 sm:w-[258px]"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-btn bg-ai-container text-on-ai-container">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="text-xs font-semibold text-ink">AI lecturer allocation</p>
                <span className="rounded-sm bg-ai-container px-1.5 py-0.5 text-[10px] font-semibold text-on-ai-container">
                  Advisory
                </span>
              </div>
              <p className="mt-1 text-[11px] leading-4 text-ink-muted">
                Ranked candidates verified against availability &amp; workload capacity.
              </p>
              <p className="mt-1.5 text-[11px] font-medium text-primary">Human approval required</p>
            </div>
          </div>
        </motion.div>

        {/* Top-Right Floating Card — Role-Aware Hierarchy */}
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-0 top-[8%] z-20 hidden rounded-xl border border-line bg-surface/95 px-3.5 py-2.5 shadow-pop backdrop-blur-sm sm:block"
          style={{ transform: 'translateZ(44px)' }}
        >
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-btn bg-secondary text-on-secondary">
              <Landmark className="size-3.5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold text-ink">Institutional hierarchy</p>
              <p className="text-[10px] text-ink-muted">Super Admin → Dean → Chairperson</p>
            </div>
          </div>
        </motion.div>

        {/* Bottom-Left Floating Card — Timetable & Curriculum */}
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          className="absolute bottom-[2%] left-0 z-20 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-pop backdrop-blur-sm min-[420px]:bottom-[5%] min-[420px]:left-[2%] min-[420px]:px-3.5 min-[420px]:py-2.5"
          style={{ transform: 'translateZ(48px)' }}
        >
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-btn bg-primary-container text-on-primary-container">
              <CalendarDays className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">Timetable &amp; courses</p>
              <p className="text-[11px] text-ink-muted">Conflict checks · Versioned curricula</p>
            </div>
          </div>
        </motion.div>

        {/* Bottom-Right Floating Card — Traceable Document Approvals */}
        <motion.div
          style={reducedMotion ? undefined : { x: floatShiftX, y: floatShiftY, transform: 'translateZ(56px)' }}
          className="absolute bottom-[4%] right-0 z-20 hidden items-center gap-2.5 rounded-xl border border-line bg-surface/95 px-3.5 py-2.5 shadow-pop backdrop-blur-sm sm:flex"
        >
          <span className="grid size-8 place-items-center rounded-btn bg-success-container text-on-success-container">
            <CircleCheck className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold text-ink">Approval timeline</p>
            <p className="text-[11px] text-ink-muted">Configurable stages · Audit trail</p>
          </div>
        </motion.div>

        {/* Small floating department/program pills */}
        <div
          className="absolute left-[4%] top-[48%] hidden items-center gap-1.5 rounded-full border border-line bg-surface/90 px-2.5 py-1 text-[11px] font-medium text-ink shadow-hairline md:inline-flex"
          style={{ transform: 'translateZ(26px)' }}
        >
          <BookOpen className="size-3.5 text-primary" aria-hidden="true" />
          Programs
        </div>
        <div
          className="absolute right-[3%] top-[48%] hidden items-center gap-1.5 rounded-full border border-line bg-surface/90 px-2.5 py-1 text-[11px] font-medium text-ink shadow-hairline md:inline-flex"
          style={{ transform: 'translateZ(26px)' }}
        >
          <Network className="size-3.5 text-primary" aria-hidden="true" />
          Departments
        </div>
      </motion.div>
    </div>
  );
}
