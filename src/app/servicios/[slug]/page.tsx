import { notFound } from "next/navigation";
import { services } from "@/data/studio";
import { PageIntro,ButtonLink,TextLink } from "@/components/studio/ui";
import { Closing } from "@/components/studio/Sections";
import { pageMetadata } from "@/lib/seo";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return services.map(s=>({slug:s.id}))}
export async function generateMetadata({params}:Props){const {slug}=await params;const s=services.find(x=>x.id===slug);return s?pageMetadata(s.title,s.description,"/servicios/"+s.id):{}}
export default async function Page({params}:Props){const {slug}=await params;const s=services.find(x=>x.id===slug);if(!s)notFound();return <><PageIntro label="Capacidades / WhoAmI" title={s.title} description={s.description}/><section className="st-section st-sand"><div className="st-wrap st-grid"><h2 className="st-heading">Áreas de trabajo.</h2><div className="st-stack"><ul className="st-detail-list">{s.capabilities.map(c=><li key={c}>{c}</li>)}</ul><p className="st-copy">El alcance se define tras conocer los procesos, prioridades y requisitos de tu organización.</p><div><ButtonLink href="/contacto">Consultar este servicio</ButtonLink></div><TextLink href="/servicios">Todos los servicios</TextLink></div></div></section><Closing/></>}
