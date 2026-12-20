import { useEffect, useRef } from 'react';
import useTheme from '../../hooks/useTheme';
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion';

/* ---------------------------------------------------------------
   Full-viewport 3D geometric plexus & architectural mesh.
   Uses stratified jittered point placement so the mesh covers
   100% of the viewport evenly without empty white pockets, with
   depth-layered vertices, connected edges, low-poly facets,
   faint grid lines, and scroll + pointer parallax.
   Uses UniCore Light & Dark tokens from unicore_design_system.md.
---------------------------------------------------------------- */

const PALETTES = {
  light: {
    grid: '148, 163, 184',
    gridAlpha: 0.25,
    edge: '37, 99, 235',
    edgeNavy: '20, 43, 74',
    ai: '124, 58, 237',
    glowPrimary: '37, 99, 235',
    glowNavy: '20, 43, 74',
    glowAi: '124, 58, 237',
    nodeAlpha: 0.78,
    edgeAlpha: 0.42,
    triAlpha: 0.11,
    glowAlpha: 0.17,
  },
  dark: {
    grid: '51, 65, 85',
    gridAlpha: 0.26,
    edge: '96, 165, 250',
    edgeNavy: '37, 99, 235',
    ai: '167, 139, 250',
    glowPrimary: '37, 99, 235',
    glowNavy: '29, 53, 87',
    glowAi: '124, 58, 237',
    nodeAlpha: 0.86,
    edgeAlpha: 0.36,
    triAlpha: 0.075,
    glowAlpha: 0.18,
  },
};

/**
 * Generates evenly distributed 2.5D points via stratified jittered cells
 * so there are no large empty gaps anywhere across the viewport.
 */
function createStratifiedPoints(width, height) {
  const isCompact = width < 768;
  const bleedX = width * 0.12;
  const bleedY = height * 0.12;
  const spanW = width + bleedX * 2;
  const spanH = height + bleedY * 2;

  const cols = isCompact ? 8 : Math.min(15, Math.max(11, Math.round(spanW / 122)));
  const rows = isCompact ? 10 : Math.min(11, Math.max(8, Math.round(spanH / 118)));
  const cellW = spanW / cols;
  const cellH = spanH / rows;

  const points = [];
  let idx = 0;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const z = 0.35 + Math.random() * 1.05;
      const jitterX = (0.15 + Math.random() * 0.7) * cellW;
      const jitterY = (0.15 + Math.random() * 0.7) * cellH;
      const baseX = -bleedX + c * cellW + jitterX;
      const baseY = -bleedY + r * cellH + jitterY;

      points.push({
        baseX,
        baseY,
        x: baseX,
        y: baseY,
        z,
        driftRadius: (12 + Math.random() * 18) * z,
        speedX: 0.00028 + Math.random() * 0.00026,
        speedY: 0.00024 + Math.random() * 0.00026,
        phaseX: Math.random() * Math.PI * 2,
        phaseY: Math.random() * Math.PI * 2,
        radius: (1.35 + Math.random() * 1.55) * (0.65 + z * 0.45),
        isAi: idx % 10 === 0,
      });
      idx += 1;
    }
  }

  return { points, bleedX, bleedY, cellSize: Math.max(cellW, cellH) };
}

export default function Background3D() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const palette = PALETTES[theme === 'dark' ? 'dark' : 'light'];

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let points = [];
    let bleedY = 0;
    let linkDist = 220;
    let frameId = 0;

    let scrollY = window.scrollY || 0;
    let smoothScroll = scrollY;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    const init = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const generated = createStratifiedPoints(width, height);
      points = generated.points;
      bleedY = generated.bleedY;
      // Guarantee neighboring cells interconnect cleanly while keeping an open plexus look.
      linkDist = Math.max(190, Math.min(265, generated.cellSize * 1.78));
    };

    const drawGrid = () => {
      const cell = width < 768 ? 52 : 68;
      const offsetY = -(smoothScroll * 0.12) % cell;
      const offsetX = (smoothPointerX * -14) % cell;

      ctx.strokeStyle = `rgba(${palette.grid}, ${palette.gridAlpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = offsetX; x <= width + cell; x += cell) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY; y <= height + cell; y += cell) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    };

    const drawAmbientDepthGlows = (time) => {
      const scrollRatio = Math.min(1, smoothScroll / Math.max(1, document.documentElement.scrollHeight - height));
      const drift = Math.sin(time * 0.00025) * 38;
      const baseR = Math.max(width, height) * 0.48;

      const glows = [
        {
          x: width * (0.18 + scrollRatio * 0.14) + drift,
          y: height * 0.24,
          r: baseR,
          color: palette.glowPrimary,
          alpha: palette.glowAlpha,
        },
        {
          x: width * (0.82 - scrollRatio * 0.16) - drift,
          y: height * 0.52,
          r: baseR * 0.92,
          color: palette.glowAi,
          alpha: palette.glowAlpha * 0.72,
        },
        {
          x: width * (0.48 + scrollRatio * 0.1),
          y: height * 0.86,
          r: baseR * 0.85,
          color: palette.glowNavy,
          alpha: palette.glowAlpha * 0.78,
        },
      ];

      glows.forEach((g) => {
        const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.r);
        grad.addColorStop(0, `rgba(${g.color}, ${g.alpha})`);
        grad.addColorStop(1, `rgba(${g.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });
    };

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      drawAmbientDepthGlows(time);
      drawGrid();

      const maxDistSq = linkDist * linkDist;
      const wrapH = height + bleedY * 2;

      // Compute gently orbiting coordinates anchored to each cell so coverage stays even forever.
      const projected = points.map((p) => {
        const ox = reducedMotion ? 0 : Math.sin(time * p.speedX + p.phaseX) * p.driftRadius;
        const oy = reducedMotion ? 0 : Math.cos(time * p.speedY + p.phaseY) * p.driftRadius;

        const parallaxY = -(smoothScroll * 0.16 * p.z);
        const wrappedY = ((((p.baseY + oy + parallaxY + bleedY) % wrapH) + wrapH) % wrapH) - bleedY;
        const px = p.baseX + ox + smoothPointerX * -26 * p.z;
        const py = wrappedY + smoothPointerY * -18 * p.z;

        return { px, py, z: p.z, radius: p.radius, isAi: p.isAi, phase: p.phaseX };
      });

      const n = projected.length;
      for (let i = 0; i < n; i += 1) {
        const a = projected[i];
        const neighbors = [];

        for (let j = i + 1; j < n; j += 1) {
          const b = projected[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const closeness = 1 - Math.sqrt(distSq) / linkDist;
            const depthWeight = Math.min(1, (a.z + b.z) * 0.58);
            const alpha = (0.2 + closeness * 0.8) * palette.edgeAlpha * depthWeight;
            const edgeColor = a.isAi || b.isAi ? palette.ai : (i + j) % 3 === 0 ? palette.edgeNavy : palette.edge;

            ctx.strokeStyle = `rgba(${edgeColor}, ${alpha})`;
            ctx.lineWidth = 0.75 + closeness * 0.75 * depthWeight;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();

            if (neighbors.length < 4 && distSq < maxDistSq * 0.75) {
              neighbors.push({ idx: j, closeness });
            }
          }
        }

        // Fill subtle low-poly facets across connected triples to eliminate empty space.
        if (neighbors.length >= 2) {
          for (let k = 0; k < neighbors.length - 1; k += 1) {
            const b = projected[neighbors[k].idx];
            const c = projected[neighbors[k + 1].idx];
            const bcDx = b.px - c.px;
            const bcDy = b.py - c.py;
            if (bcDx * bcDx + bcDy * bcDy < maxDistSq * 0.82) {
              const triAlpha = palette.triAlpha * Math.min(neighbors[k].closeness, neighbors[k + 1].closeness) * a.z;
              ctx.fillStyle = `rgba(${a.isAi ? palette.ai : palette.edge}, ${triAlpha})`;
              ctx.beginPath();
              ctx.moveTo(a.px, a.py);
              ctx.lineTo(b.px, b.py);
              ctx.lineTo(c.px, c.py);
              ctx.closePath();
              ctx.fill();
            }
          }
        }
      }

      // Render crisp vertices on top of the mesh.
      for (let i = 0; i < n; i += 1) {
        const p = projected[i];
        const pulse = reducedMotion ? 1 : 0.86 + 0.14 * Math.sin(time * 0.0018 + p.phase);
        const color = p.isAi ? palette.ai : palette.edge;
        const alpha = Math.min(1, palette.nodeAlpha * (0.48 + p.z * 0.5) * pulse);

        ctx.fillStyle = `rgba(${color}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now) => {
      smoothScroll += (scrollY - smoothScroll) * 0.08;
      smoothPointerX += (pointerX - smoothPointerX) * 0.06;
      smoothPointerY += (pointerY - smoothPointerY) * 0.06;
      render(now);
      frameId = window.requestAnimationFrame(tick);
    };

    const renderOnce = () => {
      smoothScroll = scrollY;
      smoothPointerX = 0;
      smoothPointerY = 0;
      render(0);
    };

    const handleScroll = () => {
      scrollY = window.scrollY || 0;
      if (reducedMotion) renderOnce();
    };

    const handlePointerMove = (event) => {
      if (reducedMotion) return;
      pointerX = (event.clientX / Math.max(1, width) - 0.5) * 2;
      pointerY = (event.clientY / Math.max(1, height) - 0.5) * 2;
    };

    const handleResize = () => {
      init();
      if (reducedMotion) renderOnce();
    };

    const handleVisibility = () => {
      if (reducedMotion) return;
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    init();
    if (reducedMotion) {
      renderOnce();
    } else {
      frameId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [theme, reducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
