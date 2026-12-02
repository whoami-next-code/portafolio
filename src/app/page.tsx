import { Hero,Manifesto,Services,Projects,Process,About,Closing } from "@/components/studio/Sections";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Inicio","Diseño y desarrollo de soluciones digitales, sistemas empresariales y software a medida.","/");
export default function Home(){return <><Hero/><Manifesto/><Services/><Projects/><Process/><About/><Closing/></>}
