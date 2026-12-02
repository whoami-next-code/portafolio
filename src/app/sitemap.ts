import type { MetadataRoute } from "next";
import { CANONICAL_SITE_URL } from "@/lib/site-url";
import { projects } from "@/data/projects";
import { services } from "@/data/studio";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/servicios","/proyectos","/nosotros","/contacto","/privacidad","/terminos",...services.map(s=>"/servicios/"+s.id),...projects.map(p=>"/proyectos/"+p.id)].map(path=>({url:CANONICAL_SITE_URL+path}))}
