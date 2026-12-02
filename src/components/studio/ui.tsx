import Link from "next/link";
import type { ReactNode } from "react";

export function Eyebrow({children}:{children:ReactNode}){return <p className="st-eyebrow">{children}</p>}
export function Arrow(){return <span className="st-arrow" aria-hidden="true">↗</span>}
export function ButtonLink({href,children,outline=false}:{href:string;children:ReactNode;outline?:boolean}){
  return <Link href={href} className={outline?"st-button st-button--outline":"st-button"}>{children}<Arrow/></Link>
}
export function TextLink({href,children}:{href:string;children:ReactNode}){
  return <Link href={href} className="st-link">{children}<Arrow/></Link>
}
export function PageIntro({label,title,description}:{label:string;title:string;description:string}){
  return <section className="st-section st-wrap st-stack"><Eyebrow>{label}</Eyebrow><h1 className="st-display">{title}</h1><p className="st-copy">{description}</p></section>
}
