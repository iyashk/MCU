export interface CardData {
  codename: string;
  track: string;
  pct: number;
  done: number;
  total: number;
  hoursLeft: number;
  days: number;
  event: string;
  next: string | null;
  /** One entry per title in the track, in order */
  marks: boolean[];
}

const W = 1200;
const H = 630;
const POSTER = '"Anton", "Impact", sans-serif';
const SANS = '"Barlow Condensed", sans-serif';
const MONO = '"JetBrains Mono", monospace';

/** Shortens text to fit, so a long title can never run off the card. */
function fit(c: CanvasRenderingContext2D, text: string, max: number) {
  if (c.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && c.measureText(`${t}\u2026`).width > max) t = t.slice(0, -1);
  return `${t.trimEnd()}\u2026`;
}

/** Draws the progress card. No remote images are used, so the canvas can always be exported. */
export async function drawCard(canvas: HTMLCanvasElement, d: CardData) {
  await Promise.all([document.fonts.load(`400 80px ${POSTER}`), document.fonts.load(`600 40px ${SANS}`), document.fonts.load(`500 20px ${MONO}`)]).catch(() => undefined);
  const c = canvas.getContext('2d');
  if (!c) return;
  canvas.width = W;
  canvas.height = H;

  c.fillStyle = '#08080A';
  c.fillRect(0, 0, W, H);
  const glow = c.createRadialGradient(W * 0.86, H * 0.3, 0, W * 0.86, H * 0.3, 620);
  glow.addColorStop(0, 'rgba(230,36,41,0.55)');
  glow.addColorStop(1, 'rgba(230,36,41,0)');
  c.fillStyle = glow;
  c.fillRect(0, 0, W, H);

  c.textBaseline = 'alphabetic';
  // Print dots in the corner, shrinking away from the light
  c.fillStyle = 'rgba(230,36,41,0.5)';
  for (let row = 0; row < 24; row++) {
    for (let col = 0; col < 44; col++) {
      const x = W - col * 16 - (row % 2 ? 8 : 0);
      const r = 7 * (1 - row / 24 - col / 44);
      if (r <= 0.4) continue;
      c.beginPath();
      c.arc(x, row * 16, r, 0, Math.PI * 2);
      c.fill();
    }
  }

  c.font = `400 30px ${POSTER}`;
  const mark = 'MARVELATHON';
  c.fillStyle = '#E62429';
  c.fillRect(64, 48, c.measureText(mark).width + 24, 46);
  c.fillStyle = '#FFFFFF';
  c.fillText(mark, 76, 82);
  c.font = `500 20px ${MONO}`;
  c.textAlign = 'right';
  c.fillText(d.track, W - 64, 80);
  c.textAlign = 'left';

  c.fillStyle = '#ECECEF';
  c.font = `600 48px ${SANS}`;
  c.fillText(fit(c, d.codename || 'Unnamed agent', W - 128), 64, 178);

  c.fillStyle = '#FFFFFF';
  c.font = `400 190px ${POSTER}`;
  const figure = `${d.pct}%`;
  c.fillText(figure, 62, 382);
  const x = 62 + c.measureText(figure).width + 44;
  c.font = `600 34px ${SANS}`;
  c.fillStyle = '#ECECEF';
  c.fillText(`${d.done} of ${d.total} titles`, x, 312);
  c.fillStyle = '#B4B4BC';
  c.fillText(d.hoursLeft ? `${d.hoursLeft} hours to go` : 'All caught up', x, 352);

  // The timeline: one tick per title, filled when it is done
  const left = 64;
  const gap = (W - 128) / Math.max(d.marks.length - 1, 1);
  c.strokeStyle = 'rgba(255,255,255,0.18)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(left, 462);
  c.lineTo(W - 64, 462);
  c.stroke();
  d.marks.forEach((on, i) => {
    const k = i / Math.max(d.marks.length - 1, 1);
    c.fillStyle = !on ? '#3A3A41' : k < 0.45 ? '#FFB02E' : k < 0.8 ? '#4A9BFF' : '#FF3B41';
    c.beginPath();
    c.arc(left + gap * i, 462, Math.min(8, gap * 0.38), 0, Math.PI * 2);
    c.fill();
  });

  c.font = `500 22px ${MONO}`;
  c.fillStyle = '#B4B4BC';
  c.fillText(fit(c, d.next ? `Next: ${d.next}` : 'Nothing left on this list', 640), 64, 556);
  c.textAlign = 'right';
  c.fillText(`${d.days} days to ${d.event}`, W - 64, 556);
  c.textAlign = 'left';
}

export const cardBlob = (canvas: HTMLCanvasElement) =>
  new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('The card could not be exported'))), 'image/png');
  });

export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
