import { useMemo, useState } from 'react'
import { Link, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { CATEGORIES, LOCATIONS, SAMPLE_ITEMS, iconFor } from './data.js'

const fmt = (d) => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
const today = () => new Date().toISOString().slice(0, 10)

export default function App() {
  const [items, setItems] = useState(SAMPLE_ITEMS)
  const addItem = (item) => { const n = { ...item, id: Date.now() }; setItems((p) => [n, ...p]); return n.id }
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="bar">
        <Link to="/" className="brand"><span className="brand-mark" aria-hidden="true" />Campus Lost &amp; Found</Link>
        <nav>
          <NavLink to="/" end>Browse</NavLink>
          <NavLink to="/report" className="btn btn-primary">Report an item</NavLink>
        </nav>
      </header>
      <main id="main">
        <Routes>
          <Route path="/" element={<Home items={items} />} />
          <Route path="/report" element={<Report onAdd={addItem} />} />
          <Route path="/item/:id" element={<Details items={items} />} />
          <Route path="*" element={<Empty title="Page not found" text="That page doesn't exist." />} />
        </Routes>
      </main>
      <footer className="foot">Campus Lost &amp; Found · Student-run, free to use</footer>
    </>
  )
}

function Home({ items }) {
  const [q, setQ] = useState('')
  const [type, setType] = useState('all')
  const [cat, setCat] = useState('All')
  const counts = { all: items.length, lost: items.filter((i) => i.type === 'lost').length, found: items.filter((i) => i.type === 'found').length }
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase()
    return items
      .filter((i) => (type === 'all' || i.type === type) && (cat === 'All' || i.category === cat))
      .filter((i) => !s || [i.name, i.description, i.location, i.category].join(' ').toLowerCase().includes(s))
      .sort((a, b) => b.date.localeCompare(a.date))
  }, [items, q, type, cat])
  const clear = () => { setQ(''); setType('all'); setCat('All') }

  return (
    <>
      <section className="hero">
        <div className="hero-in">
          <h1>Lost something on campus?<br />Someone may already have it.</h1>
          <p>Search items reported by students, or post what you lost or found so it can get back to its owner.</p>
          <div className="search">
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by item, place or description" aria-label="Search items" />
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="filters">
          <div className="seg" role="tablist" aria-label="Filter by type">
            {[['all', 'All'], ['lost', 'Lost'], ['found', 'Found']].map(([v, l]) => (
              <button key={v} role="tab" aria-selected={type === v} className={type === v ? 'on' : ''} onClick={() => setType(v)}>
                {l} <span>{counts[v]}</span>
              </button>
            ))}
          </div>
          <label className="sel">Category
            <select value={cat} onChange={(e) => setCat(e.target.value)}>
              <option>All</option>
              {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
            </select>
          </label>
        </div>
        <p className="count" aria-live="polite">{shown.length} {shown.length === 1 ? 'item' : 'items'}</p>
        {shown.length ? (
          <div className="grid">{shown.map((i) => <Card key={i.id} item={i} />)}</div>
        ) : (
          <Empty title="No matching items" text="Try a different search or category, or report the item yourself.">
            <button className="btn" onClick={clear}>Clear filters</button>
          </Empty>
        )}
      </section>
    </>
  )
}

function Thumb({ item }) {
  return (
    <div className={`thumb ${item.type}`}>
      {item.image ? <img src={item.image} alt={item.name} /> : <span className="glyph" aria-hidden="true">{iconFor(item.category)}</span>}
      <span className={`pill ${item.type}`}>{item.type === 'lost' ? 'Lost' : 'Found'}</span>
    </div>
  )
}

function Card({ item }) {
  return (
    <Link to={`/item/${item.id}`} className="card">
      <Thumb item={item} />
      <div className="card-b">
        <h3>{item.name}</h3>
        <p className="meta">{item.location}</p>
        <p className="meta">{item.type === 'lost' ? 'Lost' : 'Found'} on {fmt(item.date)}</p>
        <span className="tag">{item.category}</span>
      </div>
    </Link>
  )
}

function Details({ items }) {
  const { id } = useParams()
  const item = items.find((i) => String(i.id) === id)
  const [copied, setCopied] = useState(false)
  if (!item) return <Empty title="Item not found" text="It may have been removed."><Link className="btn" to="/">Back to browse</Link></Empty>
  const lost = item.type === 'lost'
  const digits = item.phone.replace(/\D/g, '')
  const copy = async () => { try { await navigator.clipboard.writeText(item.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* clipboard unavailable */ } }
  const msg = encodeURIComponent(`Hi ${item.reporter}, I saw your ${item.type} item "${item.name}" on Campus Lost & Found.`)
  return (
    <section className="wrap detail">
      <Link to="/" className="back">← Back to browse</Link>
      <div className="d-grid">
        <div className="d-main">
          <Thumb item={item} />
          <h1>{item.name}</h1>
          <p className="lead">{item.description}</p>
          <dl className="facts">
            <div><dt>Status</dt><dd>{lost ? 'Lost' : 'Found'}</dd></div>
            <div><dt>Category</dt><dd>{item.category}</dd></div>
            <div><dt>{lost ? 'Last seen at' : 'Found at'}</dt><dd>{item.location}</dd></div>
            <div><dt>Date</dt><dd>{fmt(item.date)}</dd></div>
          </dl>
        </div>
        <aside className="contact">
          <h2>{lost ? 'Did you find this?' : 'Is this yours?'}</h2>
          <p className="muted">{lost ? 'Contact the owner to return it.' : 'Contact the finder and describe the item to claim it.'}</p>
          <p className="who">{item.reporter}</p>
          <a className="btn btn-primary block" href={`mailto:${item.email}?subject=${encodeURIComponent(item.name)}`}>Email {item.reporter.split(' ')[0]}</a>
          <a className="btn block" href={`tel:${digits}`}>Call {item.phone}</a>
          <a className="btn block" href={`https://wa.me/${digits}?text=${msg}`} target="_blank" rel="noreferrer">Message on WhatsApp</a>
          <button className="btn block" onClick={copy}>{copied ? 'Email copied' : 'Copy email address'}</button>
          <p className="safe">Meet in a public campus spot, like the library or main gate.</p>
        </aside>
      </div>
    </section>
  )
}

const blank = { type: 'lost', name: '', category: '', description: '', location: '', date: today(), reporter: '', email: '', phone: '', image: null }

function Report({ onAdd }) {
  const nav = useNavigate()
  const [f, setF] = useState(blank)
  const [err, setErr] = useState({})
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }))
  const pickImage = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) { setErr((p) => ({ ...p, image: 'Choose an image under 5 MB.' })); return }
    const r = new FileReader()
    r.onload = () => { setF((p) => ({ ...p, image: r.result })); setErr((p) => ({ ...p, image: undefined })) }
    r.readAsDataURL(file)
  }
  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (!f.name.trim()) x.name = 'Enter the item name.'
    if (!f.category) x.category = 'Choose a category.'
    if (f.description.trim().length < 10) x.description = 'Add a short description (at least 10 characters).'
    if (!f.location.trim()) x.location = 'Enter where it was lost or found.'
    if (!f.date) x.date = 'Choose a date.'
    if (!f.reporter.trim()) x.reporter = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email address.'
    if (f.phone.replace(/\D/g, '').length < 10) x.phone = 'Enter a phone number with at least 10 digits.'
    setErr(x)
    if (Object.keys(x).length) { document.querySelector('[aria-invalid="true"]')?.focus(); return }
    nav(`/item/${onAdd({ ...f, name: f.name.trim() })}`)
  }
  const E = ({ k }) => err[k] ? <span className="err" role="alert">{err[k]}</span> : null
  const lost = f.type === 'lost'

  return (
    <section className="wrap narrow">
      <h1 className="h-page">Report an item</h1>
      <p className="muted">Share what you {lost ? 'lost' : 'found'}. Your contact details are shown on the item page so the right person can reach you.</p>
      <form className="form" onSubmit={submit} noValidate>
        <fieldset className="type">
          <legend>I…</legend>
          {[['lost', 'Lost an item'], ['found', 'Found an item']].map(([v, l]) => (
            <label key={v} className={`opt ${v} ${f.type === v ? 'on' : ''}`}>
              <input type="radio" name="type" value={v} checked={f.type === v} onChange={set('type')} />{l}
            </label>
          ))}
        </fieldset>

        <label>Item name<input value={f.name} onChange={set('name')} placeholder="e.g. Blue water bottle" aria-invalid={!!err.name} /><E k="name" /></label>
        <div className="two">
          <label>Category
            <select value={f.category} onChange={set('category')} aria-invalid={!!err.category}>
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => <option key={c.name}>{c.name}</option>)}
            </select><E k="category" />
          </label>
          <label>Date {lost ? 'lost' : 'found'}<input type="date" max={today()} value={f.date} onChange={set('date')} aria-invalid={!!err.date} /><E k="date" /></label>
        </div>
        <label>Location
          <input list="locs" value={f.location} onChange={set('location')} placeholder={`Where did you ${lost ? 'lose' : 'find'} it?`} aria-invalid={!!err.location} />
          <datalist id="locs">{LOCATIONS.map((l) => <option key={l} value={l} />)}</datalist><E k="location" />
        </label>
        <label>Description
          <textarea rows="4" value={f.description} onChange={set('description')} placeholder="Colour, brand, marks, what's inside…" aria-invalid={!!err.description} /><E k="description" />
        </label>
        <div className="upload">
          <span className="lbl">Photo (optional)</span>
          {f.image ? (
            <div className="preview"><img src={f.image} alt="Selected item" /><button type="button" className="btn" onClick={() => setF((p) => ({ ...p, image: null }))}>Remove photo</button></div>
          ) : (
            <label className="drop">Choose an image<small>JPG or PNG, up to 5 MB</small><input type="file" accept="image/*" onChange={pickImage} /></label>
          )}
          <E k="image" />
        </div>

        <h2 className="sub">Your contact details</h2>
        <label>Your name<input value={f.reporter} onChange={set('reporter')} autoComplete="name" aria-invalid={!!err.reporter} /><E k="reporter" /></label>
        <div className="two">
          <label>Email<input type="email" value={f.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email} /><E k="email" /></label>
          <label>Phone number<input type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" placeholder="+91 98765 43210" aria-invalid={!!err.phone} /><E k="phone" /></label>
        </div>
        <div className="actions">
          <button className="btn btn-primary" type="submit">Post {lost ? 'lost' : 'found'} item</button>
          <Link className="btn" to="/">Cancel</Link>
        </div>
      </form>
    </section>
  )
}

function Empty({ title, text, children }) {
  return <div className="empty"><h2>{title}</h2><p>{text}</p>{children}</div>
}
