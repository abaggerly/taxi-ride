export default function Contact() {
return (
<main className="container">
<div className="kicker">We’re here for you</div>
<h1 className="section-title">Contact Us</h1>
<div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
<form className="card form" onSubmit={(e)=>{e.preventDefault(); alert('Thanks! We will respond shortly.')}}>
<div className="field">
<label htmlFor="name">Your Name</label>
<input id="name" required placeholder="Jane Rider" />
</div>
<div className="field">
<label htmlFor="email">Email</label>
<input id="email" type="email" required placeholder="you@example.com" />
</div>
<div className="field">
<label htmlFor="message">Message</label>
<textarea id="message" rows="5" required placeholder="How can we help?" />
</div>
<button className="btn primary" type="submit">Send</button>
</form>
<div className="card">
<h3>Dispatch & Support</h3>
<p>Phone: (555) 0199 • Email: support@bookataxi.local</p>
<p className="notice">Emergency? Call local emergency services first, then our dispatch.</p>
<h3>Hours</h3>
<p>We operate 24/7. Support replies typically within minutes.</p>
</div>
</div>
</main>
)
}