type Particle = {
  phase: number;
  radius: number;
  depth: number;
  speed: number;
  size: number;
  brightness: number;
  orbital: boolean;
};

/** One small canvas, driven by AmbientField's existing visibility/pointer loop. */
export function createCosmicParticles(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d", { alpha: true });
  if (!context) return null;
  let width = 1;
  let height = 1;
  let particles: Particle[] = [];
  let dark = false;
  let gold = "";
  let highlight = "";
  let lastPaint = -Infinity;
  let interval = 1000 / 30;
  const connection = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  const lowPower =
    (navigator.hardwareConcurrency || 8) <= 4 ||
    (connection.deviceMemory ?? 8) <= 4 ||
    connection.connection?.saveData;

  const palette = () => {
    const style = getComputedStyle(canvas);
    gold = style.getPropertyValue("--cosmic-particle").trim();
    highlight = style.getPropertyValue("--cosmic-highlight").trim();
    dark = document.documentElement.classList.contains("dark");
    lastPaint = -Infinity;
  };
  const resize = (nextWidth: number, nextHeight: number, reduced: boolean) => {
    width = Math.max(1, nextWidth);
    height = Math.max(1, nextHeight);
    const compact = width < 768;
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      compact || lowPower ? 1 : 1.5,
    );
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    interval = 1000 / (compact || lowPower ? 20 : 30);
    const count = connection.connection?.saveData
      ? 32
      : compact
        ? 72
        : lowPower || reduced
          ? 100
          : 280;
    // Seeded placement keeps resize/theme changes calm and avoids confetti-like resets.
    let seed = 72391;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    particles = Array.from({ length: count }, (_, index) => ({
      phase: random() * Math.PI * 2,
      radius: 0.35 + random() * 0.65,
      depth: 0.25 + random() * 0.75,
      speed: (0.025 + random() * 0.025) * (index % 2 ? 1 : -1),
      size: index % 47 === 0 ? 1.7 : 0.35 + random() * 0.7,
      brightness: 0.22 + random() * 0.64,
      orbital: index % 4 !== 0,
    }));
    lastPaint = -Infinity;
  };
  const draw = (time: number, x: number, y: number, force = false) => {
    if (!force && time - lastPaint < interval) return;
    lastPaint = time;
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = dark ? "lighter" : "source-over";
    const radius = Math.min(width * 0.55, height * 0.8);
    const centerX = width * 0.76;
    const centerY = height * 0.43;
    const seconds = time / 1000;
    for (let index = 0; index < particles.length; index++) {
      const particle = particles[index];
      const angle = particle.phase + seconds * particle.speed;
      const orbitX = Math.cos(angle) * radius * particle.radius;
      const orbitY = Math.sin(angle) * radius * particle.radius * 0.42;
      // Project related elliptical paths; keep most stars around the visual side.
      const px = particle.orbital
        ? centerX + orbitX * 0.94 + orbitY * 0.34
        : width * (0.12 + (particle.phase / (Math.PI * 2)) * 0.86);
      const py = particle.orbital
        ? centerY - orbitX * 0.34 + orbitY * 0.94
        : height * particle.radius + Math.sin(seconds * 0.1 + index) * 9;
      const depth = particle.depth;
      const fade = Math.max(0.08, Math.min(1, (px / width - 0.15) * 2.5));
      const twinkle =
        0.78 + Math.sin(seconds * 0.7 + particle.phase * 3) * 0.22;
      context.globalAlpha =
        particle.brightness * fade * twinkle * (dark ? 1 : 0.78);
      context.fillStyle = index % 47 === 0 ? highlight : gold;
      context.shadowColor = highlight;
      context.shadowBlur = index % 47 === 0 ? 9 : 0;
      context.beginPath();
      context.arc(
        px - x * depth * 18,
        py - y * depth * 12,
        particle.size,
        0,
        Math.PI * 2,
      );
      context.fill();
    }
    context.shadowBlur = 0;
    context.globalAlpha = 1;
  };
  palette();
  return { resize, palette, draw };
}
