import { useEffect, useRef } from "react";

// Tres capas de puntos que derivan detrás del contenido, como un espacio
// latente. Solo se mueven las capas traseras: cada capa más cercana va a la
// mitad de velocidad que la anterior, y el texto (el plano frontal) nunca se
// mueve. Al cargar, los puntos parten de ruido y convergen en sus bandas.

const LAYERS = [
  // depth 3 (fondo): más puntos, más pequeños, más rápidos
  { share: 0.5, size: 1, speed: 0.08, alpha: 0.55, tone: "faint", parallax: 0.04 },
  { share: 0.32, size: 1.5, speed: 0.04, alpha: 0.7, tone: "faint", parallax: 0.08 },
  { share: 0.18, size: 2, speed: 0.02, alpha: 0.6, tone: "muted", parallax: 0.14 },
];

// Dos cintas que cruzan la pantalla, como en un mapa de embeddings.
const BANDS = [
  { y: 0.3, amp: 0.1, freq: 1.6, thickness: 0.07, phase: 0 },
  { y: 0.68, amp: 0.08, freq: 2.1, thickness: 0.09, phase: 2.2 },
];

const CONVERGE_MS = 1600;
const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

// Generador determinista para que el campo sea igual en cada visita.
const mulberry32 = (seed) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const buildPoints = (total) => {
  const rand = mulberry32(20261215);
  const points = [];

  LAYERS.forEach((layer, layerIndex) => {
    const count = Math.round(total * layer.share);
    for (let i = 0; i < count; i++) {
      const scattered = rand() < 0.22;
      const band = BANDS[Math.floor(rand() * BANDS.length)];
      // Distribución gaussiana aproximada alrededor del centro de la banda.
      const spread = (rand() + rand() + rand() - 1.5) / 1.5;
      points.push({
        layer: layerIndex,
        u: rand() * 1.2 - 0.1,
        band: scattered ? null : band,
        offset: scattered ? rand() : spread * band.thickness,
        startX: rand(),
        startY: rand(),
        twinkle: rand() * Math.PI * 2,
      });
    }
  });
  return points;
};

const readTones = () => {
  const styles = getComputedStyle(document.documentElement);
  return {
    faint: styles.getPropertyValue("--faint").trim() || "#4a4a4a",
    muted: styles.getPropertyValue("--muted").trim() || "#8c8c8c",
  };
};

const DataField = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let points = [];
    let tones = readTones();
    let frame = 0;
    let running = true;
    const startedAt = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const total = width < 640 ? 650 : width < 1100 ? 1100 : 1600;
      if (points.length !== total) points = buildPoints(total);
    };

    const draw = (now) => {
      const elapsed = now - startedAt;
      const t = reducedMotion.matches ? 0 : now / 1000;
      const converge = reducedMotion.matches ? 1 : easeOutExpo(elapsed / CONVERGE_MS);
      const scroll = window.scrollY;

      ctx.clearRect(0, 0, width, height);

      for (const p of points) {
        const layer = LAYERS[p.layer];
        const x = ((p.u + t * layer.speed * 0.05) % 1.2 + 1.2) % 1.2 - 0.1;
        let y;
        if (p.band) {
          const b = p.band;
          y = b.y + p.offset + b.amp * Math.sin(x * Math.PI * b.freq + b.phase + t * layer.speed);
        } else {
          y = p.offset;
        }
        // Parallax: las capas cercanas se desplazan más con el scroll.
        const py = (((y * height - scroll * layer.parallax) % height) + height) % height;

        const tx = p.startX * width + (x * width - p.startX * width) * converge;
        const ty = p.startY * height + (py - p.startY * height) * converge;

        const flicker = 0.75 + 0.25 * Math.sin(t * 1.3 + p.twinkle);
        ctx.globalAlpha = layer.alpha * flicker;
        ctx.fillStyle = tones[layer.tone];
        ctx.fillRect(tx, ty, layer.size, layer.size);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now) => {
      if (!running) return;
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches) {
        draw(performance.now());
        return;
      }
      running = true;
      frame = requestAnimationFrame(loop);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
      } else {
        start();
      }
    };

    const handleResize = () => {
      resize();
      if (reducedMotion.matches) draw(performance.now());
    };

    // Recolorea al cambiar de tema.
    const themeObserver = new MutationObserver(() => {
      tones = readTones();
      if (reducedMotion.matches) draw(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const handleScrollStatic = () => {
      if (reducedMotion.matches) draw(performance.now());
    };

    resize();
    start();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScrollStatic, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener("change", start);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScrollStatic);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotion.removeEventListener("change", start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
};

export default DataField;
