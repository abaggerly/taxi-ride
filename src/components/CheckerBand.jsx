export default function CheckerBand({ height = 18 }) {
return (
<div
aria-hidden
className="checker-band"
style={{ height: height + 'px', width: '100%' }}
/>
)
}