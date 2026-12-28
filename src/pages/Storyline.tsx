import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { STORYLINE } from '../data/storyline.ts';
import { ICON, PageHead, Poster } from '../components/ui.tsx';
import { mustTitle, toneOf, yearOf } from '../lib/catalog.ts';
import { useDossier } from '../lib/dossier.ts';
import { scrollToEl } from '../lib/motion.ts';
import { setTone } from '../lib/stage.ts';
import { patch, statusOf, useStore } from '../lib/store.ts';

const clamp = (n: number) => Math.min(STORYLINE.length - 1, Math.max(0, n));

export function Storyline() {
  const { chapter, progress, shield } = useStore();
  const index = clamp(chapter);
  const ch = STORYLINE[index];
  const { open } = useDossier();
  const article = useRef<HTMLElement>(null);
  const toc = useRef<HTMLOListElement>(null);
  const [opened, setOpened] = useState<ReadonlySet<string>>(new Set());

  const unseen = ch.watch.filter((id) => !statusOf(id, progress));
  // With the shield up, a chapter opens by itself once you have seen everything it covers.
  const sealed = shield && unseen.length > 0 && !opened.has(ch.id);

  useEffect(() => setTone(toneOf(mustTitle(ch.cover))), [ch.cover]);
  useEffect(() => {
    const list = toc.current;
    const item = list?.children[index] as HTMLElement | undefined;
    if (list && item) list.scrollTo({ left: item.offsetLeft - 24 });
  }, [index]);

  const go = (i: number) => {
    patch({ chapter: clamp(i) });
    if (article.current && article.current.getBoundingClientRect().top < 0) scrollToEl(article.current, -110);
  };

  return (
    <div className="page story">
      <PageHead title="The Storyline">
        <p>The main story in plain prose, in the order it happens. Each chapter lists the titles it covers, and gives all of them away.</p>
      </PageHead>
      <div className="story-grid">
        <nav className="toc" aria-label="Chapters">
          <ol ref={toc} data-lenis-prevent>
            {STORYLINE.map((c, i) => (
              <li key={c.id}>
                <button type="button" aria-current={i === index ? 'true' : undefined} onClick={() => go(i)}>
                  <span>{c.title}</span>
                  <small>{c.when}</small>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <article ref={article} key={ch.id} className="prose">
          <header>
            <p className="code">
              Chapter {index + 1} of {STORYLINE.length} / {ch.when}
            </p>
            <h2>{ch.title}</h2>
          </header>
          {sealed ? (
            <div className="sealed">
              <h3>This chapter is sealed</h3>
              <p>
                It spoils {unseen.length} {unseen.length === 1 ? 'title' : 'titles'} you have not marked as watched:{' '}
                {unseen.map((id) => mustTitle(id).title).join(', ')}.
              </p>
              <button type="button" className="btn" onClick={() => setOpened(new Set([...opened, ch.id]))}>
                Read it anyway
              </button>
            </div>
          ) : (
            <>
              {ch.body.map((p, i) =>
                typeof p === 'string' ? (
                  <p key={i}>{p}</p>
                ) : (
                  <div key={i} className="prose-fig">
                    <button type="button" onClick={() => open('title', p.img)} aria-label={`Open dossier: ${mustTitle(p.img).title}`}>
                      <Poster title={mustTitle(p.img)} />
                    </button>
                    <p>{p.text}</p>
                  </div>
                ),
              )}
              {ch.quote && (
                <blockquote>
                  <p>{ch.quote[0]}</p>
                  <cite>{ch.quote[1]}</cite>
                </blockquote>
              )}
            </>
          )}
          <section className="seen-in">
            <h3>Seen in</h3>
            <ul>
              {ch.watch.map((id) => {
                const t = mustTitle(id);
                return (
                  <li key={id}>
                    <button type="button" onClick={() => open('title', id)}>
                      <Poster title={t} />
                      <span>{t.title}</span>
                      <small>
                        {statusOf(id, progress) === 'w' ? (
                          <>
                            <Check {...ICON} size={12} /> Watched
                          </>
                        ) : (
                          yearOf(t)
                        )}
                      </small>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
          <nav className="pager" aria-label="Chapter pages">
            {index > 0 ? (
              <button type="button" onClick={() => go(index - 1)}>
                <ArrowLeft {...ICON} />
                <span>{STORYLINE[index - 1].title}</span>
              </button>
            ) : (
              <span />
            )}
            {index < STORYLINE.length - 1 && (
              <button type="button" onClick={() => go(index + 1)}>
                <span>{STORYLINE[index + 1].title}</span>
                <ArrowRight {...ICON} />
              </button>
            )}
          </nav>
        </article>
      </div>
    </div>
  );
}
