import { ImageResponse } from "next/og";
export const size={width:32,height:32};
export const contentType="image/png";
export default function Icon(){return new ImageResponse(<div style={{display:"flex",width:"100%",height:"100%",alignItems:"center",justifyContent:"center",background:"#20201f",color:"#f5f3ee",fontSize:23,fontWeight:700}}>W.</div>,size)}
