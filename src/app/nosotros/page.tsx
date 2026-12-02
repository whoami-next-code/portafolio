import { PageIntro } from "@/components/studio/ui";
import { Process,Closing } from "@/components/studio/Sections";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Nosotros","Filosofía, enfoque y experiencia técnica de WhoAmI.","/nosotros");
export default function Page(){return <><PageIntro label="03 / El estudio" title="Construir con criterio." description="WhoAmI nace de una visión: desarrollar tecnología útil, comprensible y preparada para evolucionar."/><section className="st-section st-sand"><div className="st-wrap st-grid"><h2 className="st-heading">Diseño, ingeniería y propósito.</h2><div className="st-stack"><p className="st-copy">Creemos en el aprendizaje continuo, las soluciones personalizadas y el compromiso con la calidad. El proceso parte de entender los problemas reales antes de elegir herramientas.</p><p className="st-copy">El portafolio de experiencia técnica de WhoAmI está vinculado al trabajo de {siteConfig.name}, desarrollador full stack.</p><a className="st-link" href={siteConfig.social.github}>Explorar repositorios públicos ↗</a></div></div></section><Process/><Closing/></>}
