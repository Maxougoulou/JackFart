export default function Donut(){
  const size = 220, stroke=26, radius=(size-stroke)/2
  const C=2*Math.PI*radius
  const parts=[
    {label:'Liquidity', v:50, c:'#4CC9F0'},
    {label:'Community', v:30, c:'#00FF7F'},
    {label:'Marketing', v:15, c:'#FF6B00'},
    {label:'Dev', v:5, c:'#C77DFF'},
  ]
  let off=0
  return (<svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
    <circle cx={size/2} cy={size/2} r={radius} fill="transparent" stroke="rgba(255,255,255,.06)" strokeWidth={stroke}/>
    {parts.map((p,i)=>{ const len=(p.v/100)*C; const el=(
      <circle key={i} cx={size/2} cy={size/2} r={radius} fill="transparent"
        stroke={p.c} strokeWidth={stroke} strokeDasharray={`${len} ${C}`}
        strokeDashoffset={-off} transform={`rotate(-90 ${size/2} ${size/2})`} />
    ); off+=len; return el })}
    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" fill="#fff" fontWeight="800" fontFamily="Inter" fontSize="22">$FART</text>
  </svg>)
}