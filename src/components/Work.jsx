import { useEffect, useRef, useState } from 'react'
import { asset, projects, site } from '../content'
import { Icon, SectionHead } from './ui'

function Compare({ before, after, title }) {
  const [pos, setPos] = useState(50)
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl focus-within:outline focus-within:outline-2 focus-within:outline-primary">
      <img src={asset(after)} alt={`${title} — after`} className="absolute inset-0 size-full object-cover" />
      <img src={asset(before)} alt={`${title} — before`} className="absolute inset-0 size-full object-cover" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">Before</span>
      <span className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs text-white">After</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#344E41] shadow-lg">
          <Icon name="compare_arrows" />
        </span>
      </div>
      <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(e.target.value)} aria-label={`Compare before and after: ${title}`} className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  )
}

function Lightbox({ image, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (image) ref.current.showModal()
    else ref.current.close()
  }, [image])
  return (
    <dialog ref={ref} onClose={onClose} onClick={onClose} aria-label={image?.title} className="max-h-[92dvh] max-w-[94vw] rounded-3xl bg-transparent p-0 backdrop:bg-black/80">
      {image && (
        <div className="relative">
          <img src={asset(image.src)} alt={image.title} className="max-h-[92dvh] rounded-3xl" />
          <button type="button" aria-label="Close" className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-black/60 text-white">
            <Icon name="close" />
          </button>
        </div>
      )}
    </dialog>
  )
}

export default function Work() {
  const [category, setCategory] = useState('All')
  const [open, setOpen] = useState(null)
  const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))]
  const shown = category === 'All' ? projects : projects.filter((p) => p.category === category)

  return (
    <section id="work" className="section">
      <div className="container-x">
        <SectionHead eyebrow="Our work" title="The proof is in the details." text={projects.length ? 'Real jobs, photographed on site.' : null} />
        {projects.length === 0 ? (
          <div className="reveal card mt-12 flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
            <span className="flex size-16 items-center justify-center rounded-3xl bg-primary-container text-on-primary-container">
              <Icon name="photo_camera" className="size-8" />
            </span>
            <div>
              <h3 className="text-2xl font-medium">Project photos are on their way.</h3>
              <p className="mt-2 max-w-xl text-on-surface-variant">
                I only show my own work here — real homes, real before and afters. New projects are added as they are finished.
              </p>
            </div>
          </div>
        ) : (
          <>
            {categories.length > 2 && (
              <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
                {categories.map((c) => (
                  <button key={c} type="button" className="chip" aria-pressed={c === category} onClick={() => setCategory(c)}>
                    {c}
                  </button>
                ))}
              </div>
            )}
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => (
                <figure key={`${p.title}-${p.after || p.photo}`} className="card p-3">
                  {p.before && p.after ? (
                    <Compare before={p.before} after={p.after} title={p.title} />
                  ) : (
                    <button type="button" className="block w-full overflow-hidden rounded-3xl" onClick={() => setOpen({ src: p.photo || p.after, title: p.title })} aria-label={`Enlarge: ${p.title}`}>
                      <img src={asset(p.photo || p.after)} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-emphasized hover:scale-105" />
                    </button>
                  )}
                  <figcaption className="px-3 pb-3 pt-4">
                    <p className="font-display text-xl">{p.title}</p>
                    {p.description && <p className="mt-1 text-sm text-on-surface-variant">{p.description}</p>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
      </div>
      <Lightbox image={open} onClose={() => setOpen(null)} />
    </section>
  )
}
