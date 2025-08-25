import CheckerBand from './CheckerBand'


export default function Footer() {
return (
<footer className="site-footer">
<CheckerBand />
<div className="container">
<div className="grid cols-3">
<div>
<h3 style={{ marginTop: 0 }}>Your Safety. Our Promise.</h3>
<p>
Professional drivers • Clean, sanitized vehicles • 24/7 support • Transparent pricing.
</p>
</div>
<div>
<h3 style={{ marginTop: 0 }}>Customer-First Service</h3>
<p>
We’ve been inspired by the golden age of cab service: punctual, polite,
and proudly dependable. If it matters to you, it matters to us.
</p>
</div>
<div>
<h3 style={{ marginTop: 0 }}>Attribution</h3>
<p className="small">
Hero imagery credits: Vintage Checker cab photos via Wikimedia Commons / Public Domain sources
(linked where shown in UI). Used under their respective licenses.
</p>
</div>
</div>
<p className="small">© {new Date().getFullYear()} Book_A_Taxi. All rights reserved.</p>
</div>
</footer>
)
}