import type { Metadata } from "next";
import { CANONICAL_SITE_URL } from "./site-url";
export const seo={brand:"WhoAmI — Soluciones Tecnológicas",title:"WhoAmI | Soluciones tecnológicas para empresas",description:"Diseñamos y desarrollamos soluciones digitales, sistemas empresariales y software a medida."} as const;
export function pageMetadata(title:string,description:string,path:string):Metadata{const url=CANONICAL_SITE_URL+path;return {title,description,alternates:{canonical:url},openGraph:{title,description,url,type:"website",locale:"es_PE",siteName:seo.brand},twitter:{card:"summary_large_image",title,description}}}
