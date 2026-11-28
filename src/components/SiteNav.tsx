"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
import {Send,X} from "lucide-react";
export default function SiteNav(){
 const[open,setOpen]=useState(false);
 const pathname=usePathname();
 const links=[{href:"/#tools",label:"Tools",active:pathname==="/"},{href:"/workspace",label:"Workspace",active:pathname.startsWith("/workspace")},{href:"/about",label:"About",active:pathname==="/about"},{href:"/contact",label:"Contact",active:pathname==="/contact"}];
 return <header className="site-header home-site-header">
  <div className="nav-wrap home-nav-wrap">
   <div className="nav-center-tab">
    <Link href="/" aria-label="UseKit home" className="brand"><img src="/usekit-mark.svg" alt=""/><span className="brand-word">UseKit</span></Link>
    <nav aria-label="Main navigation" className="desktop-site-links">{links.map(link=><Link key={link.href} className={link.active?"nav-tab is-active":"nav-tab"} aria-current={link.active?"page":undefined} href={link.href}>{link.label}</Link>)}</nav>
   </div>
   <Link className="nav-cta desktop-header-cta" href="/workspace">Open workspace <span><Send size={17} strokeWidth={2.2}/></span></Link>
   <button type="button" className="mobile-menu-toggle" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="mobile-site-menu" onClick={()=>setOpen(!open)}><span/><span/><span/></button>
  </div>
  {open&&<><button type="button" className="mobile-nav-backdrop" aria-label="Close navigation menu" onClick={()=>setOpen(false)}/><nav id="mobile-site-menu" className="mobile-nav-panel" aria-label="Site navigation"><div className="mobile-nav-head"><span>MENU</span><button type="button" className="mobile-nav-close" aria-label="Close menu" onClick={()=>setOpen(false)}><X size={22}/></button></div>{links.map(link=><Link key={link.href} className={link.active?"is-active":""} onClick={()=>setOpen(false)} href={link.href}>{link.label==="Tools"?"Explore tools":link.label}</Link>)}</nav></>}
 </header>;
}