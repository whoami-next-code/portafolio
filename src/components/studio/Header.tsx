"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { studio } from "@/data/studio";
import { ButtonLink } from "./ui";
export function Header(){
  const pathname=usePathname();
  const [open,setOpen]=useState(false);
  return <header className="st-header"><div className="st-wrap st-header-inner">
    <Link href="/" className="st-brand" onClick={()=>setOpen(false)}><strong>WhoAmI<span>.</span></strong><small>Soluciones Tecnológicas</small></Link>
    <button type="button" className="st-menu" aria-expanded={open} aria-controls="studio-nav" onClick={()=>setOpen(v=>!v)}>{open?"Cerrar":"Menú"} <span aria-hidden="true">{open?"×":"☰"}</span></button>
    <nav id="studio-nav" aria-label="Navegación principal" className={open?"st-nav is-open":"st-nav"} onKeyDown={e=>{if(e.key==="Escape")setOpen(false)}}>
      {studio.nav.map(item=>{const active=item.href==="/"?pathname==="/":pathname.startsWith(item.href);return <Link key={item.href} href={item.href} aria-current={active?"page":undefined} onClick={()=>setOpen(false)}>{item.label}</Link>})}
    </nav><div className="st-header-cta"><ButtonLink href="/contacto">Hablemos</ButtonLink></div>
  </div></header>
}
