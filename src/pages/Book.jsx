import { useMemo, useState } from 'react'


const SERVICES = [
'City Ride',
'Airport Transfer',
'Hourly Driver',
'Vintage City Tour',
]


export default function Book() {
const [form, setForm] = useState({
name: '', email: '', phone: '',
pickup: '', dropoff: '',
date: '', time: '', service: SERVICES[0], agree: false,
})
const [errors, setErrors] = useState({})
const [success, setSuccess] = useState(null)


function onChange(e) {
const { name, value, type, checked } = e.target
setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
}


function validate() {
const e = {}
if (!form.name || form.name.trim().length < 2) e.name = 'Please enter your full name.'
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.'
const digits = (form.phone || '').replace(/\D/g, '')
if (digits.length < 10) e.phone = 'Enter a valid phone number.'
if (!form.pickup) e.pickup = 'Pickup location is required.'
if (!form.dropoff && form.service !== 'Hourly Driver') e.dropoff = 'Dropoff location is required.'
if (!form.date) e.date = 'Choose a date.'
if (!form.time) e.time = 'Choose a time.'


// Date/time not in the past (allow 10 minutes buffer)
if (form.date && form.time) {
const dt = new Date(`${form.date}T${form.time}`)
const now = new Date(Date.now() + 10 * 60 * 1000)
if (isNaN(dt.getTime()) || dt < now) e.time = 'Please choose a time at least 10 minutes from now.'
}
if (!form.service) e.service = 'Please select a service.'
if (!form.agree) e.agree = 'You must accept the safety & service policy.'
return e
}


function onSubmit(e) {
e.preventDefault()
const eobj = validate()
setErrors(eobj)
if (Object.keys(eobj).length) return


// Save a stub booking locally for demo purposes
const booking = { ...form, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
const all = JSON.parse(localStorage.getItem('bookings') || '[]')
localStorage.setItem('bookings', JSON.stringify([booking, ...all]))
setSuccess(booking)
}


const minDate = useMemo(() => new Date().toISOString().slice(0, 10), [])


return (
  <main className="container">
    <div className="kicker">Book a Ride</div>
    <h1 className="section-title">Let’s get you moving</h1>

    <div className="grid" style={{ gridTemplateColumns: '1.1fr .9fr' }}>
      <form className="card form" onSubmit={onSubmit} noValidate>
        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="field">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="Jane Rider"
            />
            {errors.name && <div className="error">{errors.name}</div>}
          </div>

          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              name="phone"
              value={form.phone}
              onChange={onChange}
              placeholder="(555) 012-3456"
            />
            {errors.phone && <div className="error">{errors.phone}</div>}
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              placeholder="you@example.com"
            />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>

          <div className="field">
            <label htmlFor="service">Service</label>
            <select id="service" name="service" value={form.service} onChange={onChange}>
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            {errors.service && <div className="error">{errors.service}</div>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="pickup">Pickup Location</label>
          <input
            id="pickup"
            name="pickup"
            value={form.pickup}
            onChange={onChange}
            placeholder="123 Main St"
          />
          {errors.pickup && <div className="error">{errors.pickup}</div>}
        </div>

        {form.service !== 'Hourly Driver' && (
          <div className="field">
            <label htmlFor="dropoff">Dropoff Location</label>
            <input
              id="dropoff"
              name="dropoff"
              value={form.dropoff}
              onChange={onChange}
              placeholder="Airport / Destination"
            />
            {errors.dropoff && <div className="error">{errors.dropoff}</div>}
          </div>
        )}

        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="field">
            <label htmlFor="date">Date</label>
            <input id="date" type="date" name="date" value={form.date} onChange={onChange} min={minDate} />
            {errors.date && <div className="error">{errors.date}</div>}
          </div>

          <div className="field">
            <label htmlFor="time">Time</label>
            <input id="time" type="time" name="time" value={form.time} onChange={onChange} />
            {errors.time && <div className="error">{errors.time}</div>}
          </div>
        </div>

        <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <input type="checkbox" name="agree" checked={form.agree} onChange={onChange} />
          <span>
            I agree to the <a className="btn link" href="#policy">Safety & Service Policy</a>.
          </span>
        </label>
        {errors.agree && <div className="error">{errors.agree}</div>}

        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button className="btn primary" type="submit">Confirm Booking</button>
          {success && <span className="success">Booking saved! Check your email for details.</span>}
        </div>
      </form>

      <aside className="card">
        <h3>Safety & Service Policy</h3>
        <ul>
          <li>Professional, background-checked drivers</li>
          <li>Clean and sanitized interiors before every shift</li>
          <li>Real-time route monitoring for on-time arrival</li>
          <li>Up-front pricing, no surprises</li>
        </ul>
        <div className="notice" id="policy">
          Riding with us should feel as dependable as the classic cabs of the 50s — only safer.
        </div>
      </aside>
    </div>

    {success && (
      <section className="card" style={{ marginTop: 18 }}>
        <h3>Your Trip Summary</h3>
        <p><strong>{success.service}</strong> for {success.name}</p>
        <p>
          {success.pickup}
          {success.dropoff ? ` → ${success.dropoff}` : ''}
        </p>
        <p>{new Date(`${success.date}T${success.time}`).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p>
        <p className="small">Ref: {success.id}</p>
      </section>
    )}
  </main>
)
}