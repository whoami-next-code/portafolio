import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { PageIntro,TextLink } from "@/components/studio/ui";
import { Closing } from "@/components/studio/Sections";
import { pageMetadata } from "@/lib/seo";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return projects.map(p=>({slug:p.id}))}
export async function generateMetadata({params}:Props){const {slug}=await params;const p=projects.find(x=>x.id===slug);return p?pageMetadata(p.title,p.description,"/proyectos/"+p.id):{}}
export default async function Page({params}:Props){const {slug}=await params;const p=projects.find(x=>x.id===slug);if(!p)notFound();return <><PageIntro label={"Caso de estudio / "+p.kind} title={p.title} description={p.description}/><div className="st-wrap"><div className="st-case-image"><Image src={p.image} alt={"Captura del proyecto "+p.title} fill sizes="90vw" style={{objectFit:"contain",objectPosition:"center"}}/></div></div><section className="st-section"><div className="st-wrap st-grid"><div className="st-stack"><h2 className="st-heading">El contexto.</h2><p className="st-copy">{p.problem}</p><h2 className="st-heading">La solución.</h2><p className="st-copy">{p.built}</p></div><div className="st-stack"><h2 className="st-heading">Resultado documentado.</h2><p className="st-copy">{p.outcome}</p><h3>Tecnologías</h3><ul className="st-detail-list">{p.tags.map(t=><li key={t}>{t}</li>)}</ul><div className="st-actions">{p.links.live&&<a className="st-link" href={p.links.live} target="_blank" rel="noopener noreferrer">Ver sitio o acceso ↗</a>}{p.links.github&&<a className="st-link" href={p.links.github} target="_blank" rel="noopener noreferrer">Ver repositorio ↗</a>}</div><TextLink href="/proyectos">Volver a proyectos</TextLink></div></div></section><Closing/></>}
