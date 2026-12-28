import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { ICON, PageHead, ShieldSwitch } from '../components/ui.tsx';
import { CORE, fmtRuntime, tally } from '../lib/catalog.ts';
import { scrollToEl } from '../lib/motion.ts';
import { download } from '../lib/shareCard.ts';
import { setTone } from '../lib/stage.ts';
import { applyBackup, cleanCodename, exportBackup, isStorageOk, patch, readBackup, useStore, type Backup } from '../lib/store.ts';

export function Settings() {
  const { codename, progress, hoursPerWeek } = useStore();
  const { hash } = useLocation();
  const file = useRef<HTMLInputElement>(null);
  const sources = useRef<HTMLElement>(null);
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState<Backup | null>(null);
  const [confirming, setConfirming] = useState(false);
  const marks = Object.keys(progress).length;
  const n = tally(CORE, progress);

  useEffect(() => setTone('archive'), []);
  useEffect(() => {
    if (hash === '#sources' && sources.current) scrollToEl(sources.current, -110);
  }, [hash]);

  const save = () => {
    const { name, blob } = exportBackup();
    download(blob, name);
    setMessage(`Backup saved with ${marks} marks.`);
  };
  const restore = (b: Backup) => {
    applyBackup(b);
    setPending(null);
    setMessage(`Restored ${Object.keys(b.progress).length} marks.`);
  };
  const pick = async (f: File) => {
    const b = readBackup(await f.text());
    if (!b) return setMessage('That file does not contain any Marvelathon progress.');
    // Replacing nothing needs no confirmation.
    if (!marks) return restore(b);
    setMessage('');
    setPending(b);
  };

  return (
    <div className="page settings">
      <PageHead title="Command Settings">
        <p>Everything is stored in this browser. There is no account, and nothing is sent anywhere.</p>
      </PageHead>

      <section className="badge" aria-label="Agent badge">
        <div>
          <label htmlFor="codename">Codename</label>
          <input
            id="codename"
            value={codename}
            placeholder="Choose a codename"
            maxLength={20}
            autoComplete="off"
            spellCheck={false}
            onChange={(e) => patch({ codename: cleanCodename(e.target.value) })}
          />
        </div>
        <dl>
          <div>
            <dt>Core titles</dt>
            <dd>
              {n.done}/{n.total}
            </dd>
          </div>
          <div>
            <dt>Watched</dt>
            <dd>{fmtRuntime(n.minutesDone) || '0h'}</dd>
          </div>
          <div>
            <dt>Pace</dt>
            <dd>{hoursPerWeek}h a week</dd>
          </div>
        </dl>
      </section>

      <section className="setting">
        <div>
          <h2>Spoiler Shield</h2>
          <p>Blurs credits scenes, character histories and thread connections until you click them. Storyline chapters stay sealed until you have seen what they cover.</p>
        </div>
        <ShieldSwitch />
      </section>

      <section className="setting">
        <div>
          <h2>Backup</h2>
          <p>Save your progress to a file, or load one from another device. Backups from the first version of this site work too.</p>
          {!isStorageOk() && <p className="warn">This browser is blocking storage, so progress will be lost when you leave. Export a backup first.</p>}
        </div>
        <div className="setting-acts">
          <button type="button" className="btn" onClick={save} disabled={!marks}>
            <Download {...ICON} /> Export
          </button>
          <button type="button" className="btn" onClick={() => file.current?.click()}>
            <Upload {...ICON} /> Import
          </button>
          <input
            ref={file}
            type="file"
            accept=".json,application/json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = '';
              if (f) void pick(f);
            }}
          />
        </div>
        {pending && (
          <div className="confirm">
            <p>
              Replace your {marks} marks with the {Object.keys(pending.progress).length} in this backup?
            </p>
            <button type="button" className="btn btn-solid" onClick={() => restore(pending)}>
              Replace
            </button>
            <button type="button" className="btn" onClick={() => setPending(null)}>
              Cancel
            </button>
          </div>
        )}
      </section>

      <section className="setting">
        <div>
          <h2>Reset progress</h2>
          <p>Clears every watched and skipped mark. Your codename and settings stay.</p>
        </div>
        <div className="setting-acts">
          {confirming ? (
            <>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  patch({ progress: {} });
                  setConfirming(false);
                  setMessage('Progress cleared.');
                }}
              >
                Clear {marks} marks
              </button>
              <button type="button" className="btn" onClick={() => setConfirming(false)}>
                Cancel
              </button>
            </>
          ) : (
            <button type="button" className="btn" disabled={!marks} onClick={() => setConfirming(true)}>
              <RotateCcw {...ICON} /> Reset
            </button>
          )}
        </div>
      </section>
      <p role="status" className="settings-msg">
        {message}
      </p>

      <section className="sources" id="sources" ref={sources}>
        <h2>Sources and method</h2>
        <ul>
          <li>
            <b>Release order</b> uses US release dates, grouped by Marvel Studios phase.
          </li>
          <li>
            <b>Story order</b> follows the{' '}
            <a href="https://www.marvel.com/articles/movies/mcu-timeline-order-disney-plus" target="_blank" rel="noopener noreferrer">
              official Disney+ timeline
            </a>
            . Titles it leaves out are placed using{' '}
            <a href="https://chronologeek.app/marvel" target="_blank" rel="noopener noreferrer">
              Chronologeek
            </a>
            . Each dossier says how certain its position is.
          </li>
          <li>
            <b>Credits scenes</b> come from{' '}
            <a href="https://en.wikipedia.org/wiki/Mid-credits_and_post-credits_scenes_in_the_Marvel_Cinematic_Universe" target="_blank" rel="noopener noreferrer">
              Wikipedia
            </a>{' '}
            and{' '}
            <a href="https://thesacredtimeline.com/marvel-post-credit-scenes" target="_blank" rel="noopener noreferrer">
              The Sacred Timeline
            </a>
            , checked in December 2026.
          </li>
          <li>
            <b>Full preparation</b> is the list from{' '}
            <a href="https://countdowntodoom.vercel.app" target="_blank" rel="noopener noreferrer">
              Countdown to Doom
            </a>
            . The <b>fast track</b> is this site's own pick.
          </li>
          <li>
            <b>Streaming in India</b> comes from{' '}
            <a href="https://www.justwatch.com/in" target="_blank" rel="noopener noreferrer">
              JustWatch
            </a>
            . Series runtimes are estimates, and power classes are this site's own scale.
          </li>
        </ul>
      </section>
    </div>
  );
}
