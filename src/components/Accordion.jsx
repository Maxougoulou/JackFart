import { useState } from 'react'
export default function Accordion({items}){
  const [open, setOpen] = useState(null)
  return <div className="grid gap-3">
    {items.map((it, idx)=>{
      const isOpen = open === idx
      return <div key={idx} className="accordion-item">
        <button className="accordion-header" onClick={()=> setOpen(isOpen ? null : idx)}>
          <span>{it.q}</span><span>{isOpen ? '–' : '+'}</span>
        </button>
        {isOpen && <div className="accordion-panel">{it.a}</div>}
      </div>
    })}
  </div>
}