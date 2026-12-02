import { Services,Closing } from "@/components/studio/Sections";
import { PageIntro } from "@/components/studio/ui";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Servicios","Desarrollo web, sistemas empresariales, comercio electrónico, automatización y software a medida.","/servicios");
export default function Page(){return <><PageIntro label="01 / Capacidades" title="Tecnología para necesidades reales." description="Diseñamos soluciones a partir de los objetivos, procesos y desafíos de cada organización."/><Services intro={false}/><Closing/></>}
