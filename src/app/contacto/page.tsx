import { PageIntro } from "@/components/studio/ui";
import { ContactForm } from "@/components/studio/ContactForm";
import { siteConfig } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Contacto","Cuéntanos qué necesitas construir y conversemos sobre tu proyecto.","/contacto");
export default function Page(){return <><PageIntro label="04 / Contacto" title="Hablemos de tu proyecto." description="Cuéntanos qué necesitas construir. El primer paso es entender tu idea y tus objetivos."/><section className="st-section st-sand"><div className="st-wrap st-grid"><div className="st-stack"><h2 className="st-heading">Empecemos por una conversación.</h2><p className="st-copy">Contacto del desarrollador publicado en el portafolio existente.</p><a className="st-link" href={siteConfig.whatsapp.url}>WhatsApp · {siteConfig.whatsapp.display} ↗</a><a className="st-link" href={siteConfig.social.linkedin}>LinkedIn ↗</a></div><ContactForm/></div></section></>}
