import { Projects,Closing } from "@/components/studio/Sections";
import { PageIntro } from "@/components/studio/ui";
import { pageMetadata } from "@/lib/seo";
export const metadata=pageMetadata("Proyectos","Casos de estudio del portafolio de desarrollo WhoAmI.","/proyectos");
export default function Page(){return <><PageIntro label="02 / Trabajo" title="Software que toma forma." description="Experiencia documentada en sitios, plataformas comerciales y sistemas de administración."/><Projects all/><Closing/></>}
