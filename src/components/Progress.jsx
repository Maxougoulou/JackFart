export default function Progress({value=60}){
  return <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
    <div className="h-full bg-[color:var(--tw-color-toxic,#00FF7F)]" style={{width: `${value}%`}} />
  </div>
}