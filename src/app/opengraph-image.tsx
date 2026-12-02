import { ImageResponse } from "next/og";
export const alt="WhoAmI — Soluciones Tecnológicas";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function OpenGraphImage(){return new ImageResponse(<div style={{display:"flex",flexDirection:"column",justifyContent:"space-between",width:"100%",height:"100%",background:"#f5f3ee",color:"#20201f",padding:72}}><div style={{display:"flex",fontSize:42,fontWeight:700}}>WhoAmI.</div><div style={{display:"flex",fontSize:82,fontWeight:600,letterSpacing:-4,lineHeight:1.05,maxWidth:1000}}>Construimos tecnología que impulsa negocios.</div><div style={{display:"flex",fontSize:26,color:"#625f5a"}}>SOLUCIONES TECNOLÓGICAS / DIGITAL ARCHITECTURE</div></div>,size)}
