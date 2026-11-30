"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {BriefcaseBusiness,GraduationCap,Palette,Store,UserRound,ArrowLeft,ArrowRight,QrCode,Image as ImageIcon,Receipt,FileUser,MessageCircle} from "lucide-react";
import QuickToolsPanel from "@/components/QuickToolsPanel";
import AdSenseUnit from "@/components/AdSenseUnit";
import {tools} from "@/lib/tools";
import {getBrowserSupabase} from "@/lib/supabase-browser";

const phrases=["for Small Businesses","for Freelancers","for Creators","for Students"];
const order=["qr-code-generator","image-compressor","invoice-generator","quotation-generator","cv-generator","whatsapp-link-generator"];
const photos:Record<string,string>={
 "qr-code-generator":"https://images.pexels.com/photos/3943951/pexels-photo-3943951.jpeg?auto=compress&cs=tinysrgb&w=1200",
 "image-compressor":"https://images.pexels.com/photos/7014918/pexels-photo-7014918.jpeg?auto=compress&cs=tinysrgb&w=1200",
 "invoice-generator":"https://images.pexels.com/photos/8297220/pexels-photo-8297220.jpeg?auto=compress&cs=tinysrgb&w=1200",
 "quotation-generator":"https://images.pexels.com/photos/8962460/pexels-photo-8962460.jpeg?auto=compress&cs=tinysrgb&w=1200",
 "cv-generator":"https://images.pexels.com/photos/7610452/pexels-photo-7610452.jpeg?auto=compress&cs=tinysrgb&w=1200",
 "whatsapp-link-generator":"https://images.pexels.com/photos/40716171/pexels-photo-40716171.jpeg?auto=compress&cs=tinysrgb&w=1200"
};
export default function Home(){
 const [word,setWord]=useState(0),[typed,setTyped]=useState(""),[deleting,setDeleting]=useState(false),[query,setQuery]=useState(""),[toolControls,setToolControls]=useState<Record<string,boolean>>({});
 const carouselRef=useRef<HTMLDivElement>(null);
 const carouselPauseRef=useRef<()=>void>(()=>{});
 useEffect(()=>{let active=true;void(async()=>{try{const {data}=await getBrowserSupabase().from("site_settings").select("value").eq("key","tool_controls").maybeSingle();if(active&&data?.value)setToolControls(data.value as Record<string,boolean>);}catch{/* Public tool browsing remains available if settings cannot load. */}})();return()=>{active=false;}},[]);
 useEffect(()=>{const phrase=phrases[word];const delay=!deleting&&typed===phrase?1450:deleting?42:92;const timer=window.setTimeout(()=>{if(!deleting&&typed===phrase){setDeleting(true);return;}if(deleting&&typed===""){setDeleting(false);setWord(v=>(v+1)%phrases.length);return;}setTyped(deleting?phrase.slice(0,Math.max(0,typed.length-1)):phrase.slice(0,typed.length+1));},delay);return()=>window.clearTimeout(timer);},[typed,deleting,word]);
 useEffect(()=>{
  const el=carouselRef.current;
  if(!el)return;
  let frame=0,pausedUntil=0,last=0;
  const pause=()=>{pausedUntil=performance.now()+1800;};
  carouselPauseRef.current=pause;
  const tick=(now:number)=>{
   if(now>=pausedUntil&&now-last>=16){
    const half=el.scrollWidth/2;
    if(half>el.clientWidth&&el.scrollWidth>0){
     el.scrollLeft+=0.7;
     if(el.scrollLeft>=half)el.scrollLeft-=half;
    }
    last=now;
   }
   frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
  el.addEventListener("pointerdown",pause);
  el.addEventListener("touchstart",pause,{passive:true});
  el.addEventListener("wheel",pause,{passive:true});
  return()=>{
   cancelAnimationFrame(frame);
   el.removeEventListener("pointerdown",pause);
   el.removeEventListener("touchstart",pause);
   el.removeEventListener("wheel",pause);
   carouselPauseRef.current=()=>{};
  };
 },[]);
 const moveTools=(direction:-1|1)=>{
  const el=carouselRef.current;
  const track=el?.querySelector<HTMLElement>(".photo-tool-track");
  const card=track?.querySelector<HTMLElement>(".photo-tool-card");
  if(!el||!track||!card)return;
  carouselPauseRef.current();
  const styles=getComputedStyle(track);
  const gap=parseFloat(styles.columnGap)||parseFloat(styles.gap)||16;
  const step=card.getBoundingClientRect().width+gap;
  const half=el.scrollWidth/2;
  if(direction===1&&half>0&&el.scrollLeft+step>=half){
   el.scrollLeft=el.scrollLeft+step-half;
  }else if(direction===-1&&el.scrollLeft<=1&&half>0){
   el.scrollLeft=half-step;
  }else{
   el.scrollLeft=Math.max(0,el.scrollLeft+direction*step);
  }
 };
 const ordered=order.map(s=>tools.find(t=>t.slug===s)).filter(Boolean);
 const filtered=ordered.filter(t=>toolControls[t!.slug]!==false&&(t!.name+" "+t!.short+" "+t!.category).toLowerCase().includes(query.toLowerCase()));
 return <main className="site-shell">
  <section className="center-hero home-hero">
    <div className="home-hero-art" aria-hidden="true">
      <svg className="home-hero-waves" viewBox="0 0 1440 320" preserveAspectRatio="none" focusable="false">
        <path d="M0 126C166 91 314 96 470 129C626 162 755 183 913 155C1092 123 1258 93 1440 117V320H0V126Z" fill="#fff"/>
        <path d="M0 167C172 130 330 140 500 172C681 207 824 218 1000 187C1175 156 1304 135 1440 150V320H0V167Z" fill="#f9e6eb" opacity=".62"/>
        <path d="M0 198C176 170 347 173 530 204C718 235 894 244 1062 219C1220 195 1336 181 1440 193V320H0V198Z" fill="#fff" opacity=".94"/>
        <path d="M0 207C190 180 380 192 560 219C742 246 920 255 1090 232C1250 210 1360 204 1440 214" fill="none" stroke="#e92b50" strokeOpacity=".13" strokeWidth="2"/>
      </svg>
      <svg className="home-hero-corner" viewBox="0 0 320 170" preserveAspectRatio="none" focusable="false">
        <path d="M0 0H320C273 24 254 67 213 88C168 111 119 108 75 127C44 141 22 156 0 170V0Z" fill="#f8dbe2" opacity=".82"/>
        <path d="M0 120C50 92 94 86 142 76C193 65 234 42 266 12" fill="none" stroke="#e92b50" strokeOpacity=".14" strokeWidth="2"/>
        <path d="M0 145C52 117 100 111 149 100C207 87 251 60 284 28" fill="none" stroke="#fff" strokeOpacity=".95" strokeWidth="5"/>
      </svg>
    </div>
    <h1 className="hero-title-desktop"><span className="hero-line-one">Make everyday work</span><span className="hero-typing-line">feel easier <em className="hero-changing">{typed}<span className="type-cursor">|</span></em>.</span></h1><h1 className="hero-title-mobile"><span>Make everyday</span><span>work feel easier</span><span className="hero-mobile-typing"><em className="hero-changing">{typed}<span className="type-cursor">|</span></em>.</span></h1>
    <p><span className="hero-description-desktop">Create invoices and quotations, build a stronger CV, compress images and PDFs, make QR codes and more, all with simple tools designed to help you get things done.</span><span className="hero-description-mobile">Create invoices and quotations, build a stronger CV, compress images and PDFs, and make QR codes.</span></p>
    <div className="center-actions"><a className="button-blue hero-primary" href="/workspace">Get started for free <span><ArrowRight size={19} strokeWidth={3}/></span></a><a className="quiet-link" href="#toolkit">Explore tools</a></div>
    <div className="home-proof" aria-label="Tools for small businesses, freelancers, job seekers, creators and students">
      <div><span><Store size={17} strokeWidth={1.7}/>Small businesses</span><span><BriefcaseBusiness size={17} strokeWidth={1.7}/>Freelancers</span><span><UserRound size={17} strokeWidth={1.7}/>Job seekers</span><span><Palette size={17} strokeWidth={1.7}/>Creators</span><span><GraduationCap size={18} strokeWidth={1.7}/>Students</span></div>
    </div>
  </section>
  <QuickToolsPanel/>
  <section className="toolkit-section" id="toolkit"><div className="toolkit-heading"><div><span className="section-kicker">ALL TOOLS</span><h2>Find your tool.<br/><em>Find your flow.</em></h2></div><div className="toolkit-intro"><p>Practical tools for business, work and everyday life. Choose what you need and get moving.</p><label className="search-control"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search all tools" aria-label="Search tools"/></label></div></div>
   <div className="photo-tool-carousel-shell"><div className="photo-tool-carousel" ref={carouselRef} aria-label="Browse UseKit tools"><div className="photo-tool-track">{[0,1].map(copy=>filtered.map((tool,index)=><article className="photo-tool-card" key={`${copy}-${tool!.slug}`} aria-hidden={copy===1?true:undefined}><div className="photo-tool-image"><img src={photos[tool!.slug]} alt="" loading={index>2?"lazy":"eager"}/><span className="photo-tool-shade"/><span className="photo-tool-icon">{tool!.slug==="qr-code-generator"?<QrCode/>:tool!.slug==="image-compressor"?<ImageIcon/>:tool!.slug==="cv-generator"?<FileUser/>:tool!.slug==="whatsapp-link-generator"?<MessageCircle/>:<Receipt/>}</span></div><div className="photo-tool-meta"><span className="tool-number">0{index+1}</span><span className="tool-category">{tool!.tag}</span></div><div className="photo-tool-copy"><h3>{tool!.name}</h3><p>{tool!.short}</p><Link className="photo-tool-action" href={"/tools/"+tool!.slug} tabIndex={copy===1?-1:undefined}>Open tool</Link></div></article>))}</div></div><div className="photo-tool-carousel-controls"><button type="button" className="photo-tool-arrow photo-tool-arrow-left" aria-label="Previous tools" onClick={()=>moveTools(-1)}><ArrowLeft size={18}/></button><button type="button" className="photo-tool-arrow photo-tool-arrow-right" aria-label="Next tools" onClick={()=>moveTools(1)}><ArrowRight size={18}/></button></div></div>
   {filtered.length===0&&<p className="no-tools">No tools match that search. Try another word.</p>}
   <p className="toolkit-footer"><span>{filtered.length} PRACTICAL TOOLS</span></p>
  </section>
  <AdSenseUnit placement="home"/>
  <section className="feature-split"><article className="feature-dark"><span className="mini-label">BUILT FOR REAL EVERYDAY WORK</span><h2>Business-ready.<br/><em>Life-friendly.</em></h2><p>For freelancers, growing businesses and job seekers, UseKit brings practical tools together in one simple workspace.</p><div className="feature-tabs"><Link href="/#toolkit">For business owners</Link><Link href="/#toolkit">For professionals</Link><Link href="/#toolkit">For job seekers</Link></div><div className="dark-feature-bottom"><span>THE USEKIT PROMISE</span><strong>Useful by design.<br/>Simple to finish.</strong><Link href="/about">About UseKit</Link></div></article><article className="feature-portrait"><div className="lady-image"/><div className="portrait-wash"/><div className="portrait-copy"><span>MADE FOR YOUR NEXT MOVE</span><h3>Good work<br/>deserves good tools.</h3></div><div className="portrait-pills"><span>Free to use</span><span>Works on mobile</span></div></article></section>
  <section className="home-about-intro" aria-labelledby="home-about-title">
    <div className="home-about-copy">
      <span className="section-kicker">A LITTLE ABOUT USEKIT</span>
      <h2 id="home-about-title">Everyday tools.<br/><em>More time for what matters.</em></h2>
      <p>UseKit brings free practical online tools and smart assistance together to make everyday work easier. Create business documents, improve your CV, prepare files for online applications and handle everyday digital tasks without paying for a separate tool each time.</p>
      <Link href="/about" className="home-about-link">Get to know UseKit <span aria-hidden="true">→</span></Link>
    </div>
    <div className="home-about-points">
      <div><strong>01</strong><span><b>Create with confidence</b><small>CVs, invoices, quotations and useful digital assets.</small></span></div>
      <div><strong>02</strong><span><b>Improve what you have</b><small>Make existing work clearer, stronger and more professional.</small></span></div>
      <div><strong>03</strong><span><b>Get everyday tasks done</b><small>Smart assistance and simple tools, all in one place.</small></span></div>
    </div>
  </section>
  <section className="closing-stage"><div className="closing-art"/><div className="closing-content"><span className="section-kicker">A BETTER KIND OF EVERYDAY</span><h2>Start with one<br/><em>small win.</em></h2><p>Choose a tool, make it happen, and get back to what matters.</p><a className="button-blue" href="#quick-tools">Get started free</a></div></section>
 </main>;
}