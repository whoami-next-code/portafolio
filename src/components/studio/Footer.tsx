import Link from "next/link";
import { studio,services } from "@/data/studio";
import { siteConfig } from "@/data/site";
export function Footer(){return <footer className="st-black st-section"><div className="st-wrap">
  <div className="st-footer-grid"><div className="st-stack"><Link href="/" className="st-brand"><strong>WhoAmI<span>.</span></strong><small>Soluciones Tecnológicas</small></Link><p className="st-copy">Diseño y desarrollo de soluciones digitales con criterio, precisión y propósito.</p></div>
  <div><p className="st-label">Explorar</p>{studio.nav.map(n=><Link key={n.href} href={n.href}>{n.label}</Link>)}</div>
  <div><p className="st-label">Capacidades</p>{services.map(s=><Link key={s.id} href={"/servicios/"+s.id}>{s.title}</Link>)}</div>
  <div><p className="st-label">Conectar</p><Link href="/contacto">Contacto</Link><a href={siteConfig.social.github}>GitHub</a><a href={siteConfig.social.linkedin}>LinkedIn del desarrollador</a></div></div>
  <div className="st-footer-bottom st-rule"><span>© {new Date().getFullYear()} WhoAmI</span><Link href="/privacidad">Privacidad y contacto</Link><Link href="/terminos">Uso del sitio</Link></div>
  <div className="st-wordmark" aria-hidden="true">WhoAmI.</div>
</div></footer>}
