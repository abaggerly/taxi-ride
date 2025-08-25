import CheckerBand from './CheckerBand'


export default function Header() {
return (
<header className="site-header">
<div className="container" style={{ paddingBottom: 10 }}>
<div className="brand" aria-label="Book_A_Taxi brand">
<span role="img" aria-label="taxi">🚕</span>
<span>Book_A_Taxi</span>
</div>
<div className="sub">Safety First • Service Always</div>
</div>
<CheckerBand />
</header>
)
}