import { CANONICAL_SITE_URL } from "./site-url";
import { seo } from "./seo";
import { projects } from "@/data/projects";
export function buildJsonLd():Record<string,unknown>{const url=CANONICAL_SITE_URL+"/";return {"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":url+"#organization",name:"WhoAmI",alternateName:seo.brand,url,description:seo.description},{"@type":"WebSite","@id":url+"#website",name:seo.brand,url,inLanguage:"es-PE",publisher:{"@id":url+"#organization"}},{"@type":"ItemList",name:"Portafolio de desarrollo",itemListElement:projects.map((p,i)=>({"@type":"ListItem",position:i+1,url:url+"proyectos/"+p.id,name:p.title}))}]}}
