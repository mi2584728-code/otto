import { useEffect, useMemo, useRef, useState } from 'react'
import { CARS, CREDITS, euro, monthly, type Car } from './data'

type Priority = 'range' | 'comfort' | 'performance' | 'tech'
type Use = 'commute' | 'trips' | 'family' | 'fun'

const USES: { id: Use; label: string }[] = [
  { id: 'commute', label: 'Daily commute' },
  { id: 'trips', label: 'Long trips' },
  { id: 'family', label: 'Family duty' },
  { id: 'fun', label: 'Weekend fun' },
]

const PRIORITIES: { id: Priority; label: string }[] = [
  { id: 'range', label: 'Range' },
  { id: 'comfort', label: 'Comfort' },
  { id: 'performance', label: 'Performance' },
  { id: 'tech', label: 'Technology' },
]

function scoreOf(car: Car, budget: number, uses: Use[], priorities: Priority[]) {
  let s = 34
  if (car.price <= budget) s += 24 - Math.min(12, ((budget - car.price) / Math.max(budget, 1)) * 14)
  else s -= Math.min(34, ((car.price - budget) / Math.max(budget, 1)) * 110)

  if (uses.length) {
    const overlap = uses.filter(u => car.use.includes(u)).length
    s += (overlap / uses.length) * 20
  }
  if (priorities.length) {
    const avg = priorities.reduce((acc, p) => acc + car.scores[p], 0) / priorities.length
    s += (avg / 100) * 24
  } else {
    s += 10
  }
  return Math.max(41, Math.min(98, Math.round(s)))
}

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') }),
      { threshold: 0.12 }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Ring({ value, size = 22, color = '#D9482B' }: { value: number; size?: number; color?: string }) {
  const r = (size - 3) / 2
  const c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="ring">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E3DED0" strokeWidth="2.5" />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="2.5"
        strokeDasharray={`${(value / 100) * c} ${c}`} strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  )
}

export default function App() {
  const [stuck, setStuck] = useState(false)
  const [uses, setUses] = useState<Use[]>(['commute', 'family'])
  const [priorities, setPriorities] = useState<Priority[]>(['comfort', 'range'])
  const [budget, setBudget] = useState(95000)
  const [openCar, setOpenCar] = useState<Car | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const [cmpA, setCmpA] = useState('mercedes-eqe')
  const [cmpB, setCmpB] = useState('bmw-i4')
  const matcherRef = useRef<HTMLDivElement>(null)

  useReveal()

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenCar(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const ranked = useMemo(
    () => CARS.map(car => ({ car, score: scoreOf(car, budget, uses, priorities) })).sort((a, b) => b.score - a.score),
    [budget, uses, priorities]
  )

  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter(x => x !== v) : [...list, v])

  const heroCar = CARS[0]
  const carA = CARS.find(c => c.id === cmpA)!
  const carB = CARS.find(c => c.id === cmpB)!

  return (
    <>
      <header className={`nav ${stuck ? 'stuck' : ''}`}>
        <div className="wrap nav-inner">
          <div className="logo"><span className="logo-mark"><i /></span>otto</div>
          <nav className="nav-links">
            <a href="#how">How it works</a>
            <a href="#matcher">The matcher</a>
            <a href="#compare">Compare</a>
          </nav>
          <div className="nav-cta">
            <span className="nav-phone">Berlin · Munich · Hamburg</span>
            <button className="btn btn-dark btn-sm" onClick={() => matcherRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
              Try the matcher
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="eyebrow"><span className="dot" />AI car concierge · 5,412 listings</span>
              <h1 className="display">Tell us how you<br />drive. We&apos;ll find <em>the car.</em></h1>
              <p className="lede">
                Otto reads the way you actually use a car — the commute, the school run, the
                twice-a-year drive to the coast — and narrows five thousand listings down to the
                three worth your Saturday.
              </p>
              <div className="hero-actions">
                <button className="btn btn-accent" onClick={() => matcherRef.current?.scrollIntoView({ behavior: 'smooth' })}>
                  Find my car
                </button>
                <button className="btn btn-ghost" onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}>
                  How it scores
                </button>
              </div>
              <div className="hero-note">
                <div className="avatars"><span>MK</span><span>JR</span><span>AL</span><span>+</span></div>
                <span>2,180 drivers matched this month · average 3.1s per brief</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="photo-card">
                <img src={heroCar.photo} alt={heroCar.name} />
                <div className="match-badge">
                  <Ring value={96} />
                  96% match · your brief
                </div>
                <div className="spec-strip">
                  <div>Range<b>{heroCar.range} km</b></div>
                  <div>0–100<b>{heroCar.zeroTo100}s</b></div>
                  <div>Price<b>{euro(heroCar.price)}</b></div>
                </div>
              </div>
              <div className="float-card">
                <div className="fc-label">Why it ranked first</div>
                <p>You drive 38 km a day and asked for comfort. The RS has the second-longest range here and the quietest cabin at motorway speed.</p>
                <div className="bars">
                  {[['Comfort', 78], ['Range', 82], ['Fit to budget', 64]].map(([label, v]) => (
                    <div className="bar-row" key={label as string}>
                      <span style={{ width: 54 }}>{label}</span>
                      <span className="track"><i style={{ width: `${v}%` }} /></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="stats">
          <div className="wrap stats-inner">
            {[['5,412', 'live listings, refreshed hourly'], ['38', 'point inspection per car'], ['3.1s', 'to turn a brief into a shortlist'], ['94%', 'of members buy from the top three']].map(([n, l]) => (
              <div className="stat" key={l}><b>{n}</b><span>{l}</span></div>
            ))}
          </div>
        </div>

        <section className="sec" id="how">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow"><span className="dot" />How it works</span>
              <h2 className="sec-title">Three questions. Then the shortlist.</h2>
              <p className="sec-sub">Most car sites ask you to filter. Otto asks what your week looks like, then explains every ranking decision in plain language.</p>
            </div>
            <div className="steps">
              {[
                ['01', 'Describe your week', 'Commute distance, who rides with you, how often you leave the city. Two minutes, no account.', 'Brief · 2 min'],
                ['02', 'We score every listing', 'Range, running cost, cabin noise, service network and resale are weighted against your answers — not everyone else’s.', 'Model · 41 signals'],
                ['03', 'Walk away with three', 'Each car comes with the reason it ranked, the reason it did not rank first, and a booking link for a real test drive.', 'Shortlist · 3 cars'],
              ].map(([n, h, p, m]) => (
                <div className="step reveal" key={n}>
                  <span className="num">{n}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                  <div className="mini">{m}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="matcher-sec" id="matcher" ref={matcherRef}>
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow"><span className="dot" />The matcher</span>
              <h2 className="sec-title">Move a slider. Watch the ranking change.</h2>
              <p className="sec-sub">This is the real scoring engine, running on a five-car sample of the live inventory.</p>
            </div>

            <div className="matcher">
              <div className="panel reveal">
                <div className="field-block">
                  <div className="panel-label">What you use it for</div>
                  <div className="chips">
                    {USES.map(u => (
                      <button key={u.id} className={`chip ${uses.includes(u.id) ? 'on' : ''}`} onClick={() => setUses(v => toggle(v, u.id))}>
                        {u.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field-block">
                  <div className="panel-label">Budget</div>
                  <div className="budget-val">{euro(budget)}<small>all-in</small></div>
                  <input type="range" min={35000} max={140000} step={2500} value={budget} onChange={e => setBudget(Number(e.target.value))} />
                  <div className="range-ends"><span>€35k</span><span>€140k</span></div>
                </div>

                <div className="field-block">
                  <div className="panel-label">What matters most</div>
                  <div className="chips">
                    {PRIORITIES.map(p => (
                      <button key={p.id} className={`chip ${priorities.includes(p.id) ? 'on' : ''}`} onClick={() => setPriorities(v => toggle(v, p.id))}>
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="results-head">
                  <h3>Top matches</h3>
                  <span>{ranked.filter(r => r.car.price <= budget).length} of {CARS.length} within budget</span>
                </div>
                <div className="results">
                  {ranked.slice(0, 3).map(({ car, score }, i) => (
                    <article className="result" key={car.id} style={{ animationDelay: `${i * 60}ms` }} onClick={() => setOpenCar(car)}>
                      <img src={car.photo} alt={car.name} />
                      <div>
                        <div className="r-name">{car.name}</div>
                        <div className="r-trim">{car.year} · {car.trim}</div>
                        <div className="r-why">{car.why}</div>
                        <div className="score">
                          <span>{score}% match</span>
                          <span className="track"><i style={{ width: `${score}%` }} /></span>
                          {car.price > budget && <span style={{ color: '#B93A20' }}>· {euro(car.price - budget)} over budget</span>}
                        </div>
                      </div>
                      <div className="r-price">
                        <b>{euro(car.price)}</b>
                        <span>{monthly(car.price)}/mo · 48 mo</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" id="compare">
          <div className="wrap">
            <div className="sec-head reveal">
              <span className="eyebrow"><span className="dot" />Side by side</span>
              <h2 className="sec-title">The two you keep coming back to.</h2>
              <p className="sec-sub">Pick any pair. The better number in each row is marked — no marketing copy in between.</p>
            </div>

            <div className="cmp-switch reveal">
              {CARS.map(c => (
                <button key={c.id} className={cmpA === c.id ? 'on' : ''} onClick={() => setCmpA(c.id)}>A · {c.name}</button>
              ))}
              {CARS.map(c => (
                <button key={'b' + c.id} className={cmpB === c.id ? 'on' : ''} onClick={() => setCmpB(c.id)}>B · {c.name}</button>
              ))}
            </div>

            <div className="compare">
              {[carA, carB].map((car, idx) => {
                const other = idx === 0 ? carB : carA
                return (
                  <div className="cmp-card reveal" key={idx}>
                    <img src={car.photo} alt={car.name} />
                    <div className="cmp-body">
                      <h4>{car.name}</h4>
                      <div className="sub">{car.year} · {car.trim}</div>
                      <div className={`cmp-row ${car.price < other.price ? 'best' : ''}`}><span>Price</span><b>{euro(car.price)}</b></div>
                      <div className={`cmp-row ${car.range > other.range ? 'best' : ''}`}><span>Range (WLTP)</span><b>{car.range} km</b></div>
                      <div className={`cmp-row ${car.zeroTo100 < other.zeroTo100 ? 'best' : ''}`}><span>0–100 km/h</span><b>{car.zeroTo100}s</b></div>
                      <div className={`cmp-row ${car.boot > other.boot ? 'best' : ''}`}><span>Boot</span><b>{car.boot} L</b></div>
                      <div className={`cmp-row ${car.seats > other.seats ? 'best' : ''}`}><span>Seats</span><b>{car.seats}</b></div>
                      <div className={`cmp-row ${car.scores.comfort > other.scores.comfort ? 'best' : ''}`}><span>Cabin comfort</span><b>{car.scores.comfort}/100</b></div>
                      <div className={`cmp-row ${car.scores.tech > other.scores.tech ? 'best' : ''}`}><span>Technology</span><b>{car.scores.tech}/100</b></div>
                      <button className="btn btn-dark" style={{ width: '100%', marginTop: 16 }} onClick={() => setOpenCar(car)}>
                        Book a test drive
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="cta-band">
          <div className="wrap">
            <h2>Bring your brief. We&apos;ll bring the three.</h2>
            <p>Free to match, free to compare. Otto only earns when you buy through us — so the ranking stays honest.</p>
            <div className="cta-row">
              <button className="btn btn-accent" onClick={() => { setOpenCar(null); matcherRef.current?.scrollIntoView({ behavior: 'smooth' }) }}>
                Start with the matcher
              </button>
              <button className="btn btn-ghost" style={{ borderColor: '#5A6E5F', color: '#EFF3EC' }} onClick={() => setToast('A specialist will call you within one working day')}>
                Talk to a specialist
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <div className="logo" style={{ marginBottom: 12 }}><span className="logo-mark"><i /></span>otto</div>
              <p style={{ maxWidth: 260 }}>An independent car concierge. We do not take payment for placement — only a fee when a purchase completes.</p>
            </div>
            <div>
              <h5>Product</h5>
              <a href="#matcher">The matcher</a>
              <a href="#compare">Compare cars</a>
              <a href="#how">How scoring works</a>
            </div>
            <div>
              <h5>Company</h5>
              <a href="#how">About</a>
              <a href="#how">Careers</a>
              <a href="#how">Press</a>
            </div>
            <div>
              <h5>Contact</h5>
              <a href="#how">hello@otto.example</a>
              <a href="#how">+49 30 0000 000</a>
              <a href="#how">Berlin</a>
            </div>
          </div>
          <div className="credits">
            Demo project — sample inventory, no real listings. Car photography from Wikimedia Commons:{' '}
            {CREDITS.map((c, i) => (
              <span key={c.car}>
                {i > 0 && ' · '}
                <a href={c.href} target="_blank" rel="noreferrer">{c.car}</a> by {c.author} ({c.license})
              </span>
            ))}
            . Interface, scoring model and copy built with React and TypeScript.
          </div>
        </div>
      </footer>

      {openCar && (
        <div className="modal-scrim" onClick={() => setOpenCar(null)}>
          <div className="modal" onClick={e => e.stopPropagation()} style={{ position: 'relative' }}>
            <button className="btn btn-ghost btn-sm modal-close" onClick={() => setOpenCar(null)}>Close</button>
            <img src={openCar.photo} alt={openCar.name} />
            <div className="modal-body">
              <span className="eyebrow" style={{ marginBottom: 6 }}><span className="dot" />{openCar.body} · {openCar.year}</span>
              <h3>{openCar.name}</h3>
              <p style={{ color: '#4A4A40', marginTop: 0 }}>{openCar.why}</p>
              <div className="modal-grid">
                <div><label>Price</label><b>{euro(openCar.price)}</b></div>
                <div><label>Monthly</label><b>{monthly(openCar.price)}</b></div>
                <div><label>Range</label><b>{openCar.range} km</b></div>
                <div><label>0–100</label><b>{openCar.zeroTo100}s</b></div>
                <div><label>Seats</label><b>{openCar.seats}</b></div>
                <div><label>Boot</label><b>{openCar.boot} L</b></div>
              </div>
              <button className="btn btn-accent" style={{ width: '100%' }} onClick={() => { setToast(`Test drive requested for the ${openCar.name}`); setOpenCar(null) }}>
                Request a test drive
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={`toast ${toast ? 'on' : ''}`}><i />{toast}</div>
    </>
  )
}
