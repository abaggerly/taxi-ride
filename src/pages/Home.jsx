export default function Home() {
  return (
    <main className="container">
      <section className="hero" aria-labelledby="welcome-title">
        <img
          className="hero-img"
          alt="1950s Cab"
          src="https://www.shutterstock.com/image-photo/yellow-taxi-cab-litup-sign-600w-2478536627.jpg"
      
        />
        <div className="hero-content">
          <div className="kicker">Welcome aboard</div>
          <h1 id="welcome-title">Reliable rides with a vintage soul.</h1>
          <p>
            Experience five-star service in a modern fleet with a classic 1950s cab feel.
            Safety and customer care come first — every time.
          </p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a className="btn primary" href="/book">Book a Ride</a>
            <a className="btn" href="/services">Explore Services</a>
          </div>
        </div>
      </section>

      <section style={{ marginTop: 26 }}>
        <div className="kicker">Why ride with us</div>
        <h2 className="section-title">Built on safety, powered by service</h2>
        <div className="grid cols-3">
          <article className="card">
            <h3>Safety-first culture</h3>
            <p>Background-checked drivers, real-time route monitoring, and preventative maintenance.</p>
          </article>
          <article className="card">
            <h3>Exceptional service</h3>
            <p>Courteous pros trained to deliver stress-free, punctual rides — day or night.</p>
          </article>
          <article className="card">
            <h3>Vintage charm</h3>
            <p>Modern comforts wrapped in a timeless 1950s cab aesthetic. Nostalgia without compromise.</p>
          </article>
        </div>
      </section>
    </main>
  )
}
