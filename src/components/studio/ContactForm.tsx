"use client";
import { useState,type FormEvent } from "react";
import { services } from "@/data/studio";
import { siteConfig } from "@/data/site";
export function ContactForm(){
  const [status,setStatus]=useState("");
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();const data=new FormData(e.currentTarget);
    if(String(data.get("website")??""))return;
    const fields=[["Nombre","name"],["Empresa","company"],["Correo","email"],["Teléfono","phone"],["Servicio","service"],["Presupuesto","budget"],["Proyecto","message"]].map(([label,key])=>label+": "+String(data.get(key)??"").trim()).join("\n");
    const url="https://wa.me/"+siteConfig.whatsapp.e164+"?text="+encodeURIComponent("Hola, quisiera conversar sobre un proyecto con WhoAmI.\n"+fields);
    setStatus("Abriendo WhatsApp. Revisa el mensaje y pulsa enviar allí; todavía no hemos recibido tu solicitud.");
    window.location.assign(url);
  }
  return <form className="st-form" onSubmit={submit}>
    <div className="st-form-grid"><label>Nombre *<input name="name" autoComplete="name" required maxLength={100}/></label><label>Empresa<input name="company" autoComplete="organization" maxLength={120}/></label><label>Correo electrónico *<input name="email" type="email" autoComplete="email" required maxLength={150}/></label><label>Teléfono<input name="phone" type="tel" autoComplete="tel" maxLength={35}/></label><label>Servicio de interés *<select name="service" required defaultValue=""><option value="" disabled>Selecciona un servicio</option>{services.map(s=><option key={s.id}>{s.title}</option>)}<option>Otro / Por definir</option></select></label><label>Presupuesto aproximado (opcional)<input name="budget" maxLength={100} placeholder="Por definir"/></label></div>
    <label>Descripción del proyecto *<textarea name="message" rows={6} required minLength={10} maxLength={2000}/></label>
    <div className="st-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    <p className="st-copy">El formulario prepara un mensaje para el contacto publicado en el portafolio. No envía información a un servidor de WhoAmI ni confirma recepción. WhatsApp es un servicio externo.</p><button className="st-button" type="submit">Continuar en WhatsApp <span aria-hidden="true">↗</span></button><p role="status">{status}</p>
  </form>
}
