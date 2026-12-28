import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Eye, Shield, ShieldOff } from 'lucide-react';
import type { Title } from '../data/types.ts';
import { posterOf } from '../lib/catalog.ts';
import { useScrollLock } from '../lib/motion.ts';
import { patch, useStore } from '../lib/store.ts';

/** Shared icon size: thin strokes everywhere. */
export const ICON = { size: 16, strokeWidth: 1.5 } as const;

/* ------------------------------ poster ------------------------------ */

const isLogo = (src: string) => /logo/i.test(src);

/** Falls back to a typeset cover when there is no artwork or it fails to load. */
export function Poster({ title, eager = false }: { title: Title; eager?: boolean }) {
  const src = posterOf(title);
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [src]);
  if (!src || broken) {
    return (
      <span className="poster poster-type" aria-hidden="true">
        <span>{title.title}</span>
      </span>
    );
  }
  return (
    <span className={`poster${isLogo(src) ? ' poster-logo' : ''}`}>
      <img
        src={src}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setBroken(true)}
      />
    </span>
  );
}

/* ------------------------------ spoilers ------------------------------ */

/** Blurred until clicked while the Spoiler Shield is on. */
export function Spoiler({ children, label = 'Reveal spoiler' }: { children: ReactNode; label?: string }) {
  const { shield } = useStore();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [shield]);
  if (!shield || open) return <div className="spoiler">{children}</div>;
  return (
    <div className="spoiler is-hidden">
      <div className="spoiler-text" aria-hidden="true">
        {children}
      </div>
      <button type="button" className="spoiler-btn" onClick={() => setOpen(true)}>
        <Eye {...ICON} size={14} /> {label}
      </button>
    </div>
  );
}

export function ShieldSwitch({ compact = false }: { compact?: boolean }) {
  const { shield } = useStore();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={shield}
      aria-label="Spoiler Shield"
      title={shield ? 'Spoiler Shield is on: twists stay blurred until you click them' : 'Spoiler Shield is off: everything is visible'}
      className={`shield-switch${shield ? ' is-on' : ''}`}
      onClick={() => patch({ shield: !shield })}
    >
      {shield ? <Shield {...ICON} /> : <ShieldOff {...ICON} />}
      {!compact && <span>Shield {shield ? 'on' : 'off'}</span>}
    </button>
  );
}

/* ------------------------------ controls ------------------------------ */

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === value} onClick={() => onChange(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Bar({ pct, label }: { pct: number; label: string }) {
  return (
    <div className="bar" role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
      <i style={{ transform: `scaleX(${pct / 100})` }} />
    </div>
  );
}

export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      <h1>{title}</h1>
      {children && <div className="page-lede">{children}</div>}
    </header>
  );
}

/* ------------------------------ dialog ------------------------------ */

/** Native <dialog>: focus trapping, Escape and an inert page behind it come from the browser. */
export function Dialog({
  open,
  onClose,
  className,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  className: string;
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useScrollLock(open);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
