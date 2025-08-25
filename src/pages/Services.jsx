export default function Services() {
const services = [
{ title: 'City Rides', desc: 'Point‑to‑point rides anywhere in town.' },
{ title: 'Airport Transfers', desc: 'On-time pickups with real‑time flight tracking.' },
{ title: 'Hourly Driver', desc: 'Flexible, wait‑and‑return by the hour.' },
{ title: 'Vintage City Tour', desc: 'Guided retro‑themed tour in our classic‑styled vehicles.' },
]
return (
<main className="container">
<div className="kicker">What we do</div>
<h1 className="section-title">Services</h1>
<div className="grid cols-3">
{services.map((s) => (
<article key={s.title} className="card">
<h3>{s.title}</h3>
<p>{s.desc}</p>
<a className="btn" href="/book">Book {s.title}</a>
</article>
))}
</div>
</main>
)
}