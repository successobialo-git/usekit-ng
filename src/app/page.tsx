"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {BriefcaseBusiness,GraduationCap,Palette,Store,UserRound,ArrowLeft,ArrowRight,QrCode,Image as ImageIcon,Receipt,FileUser,MessageCircle,Sparkles} from "lucide-react";
import QuickToolsPanel from "@/components/QuickToolsPanel";
import AdSenseUnit from "@/components/AdSenseUnit";
import {tools} from "@/lib/tools";
import {getBrowserSupabase} from "@/lib/supabase-browser";

const phrases=["easier","for Small Businesses","for Freelancers","for Creators","for Students"];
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
  <section className="center-hero home-hero home-hero-v2">
    <div className="hero-copy">
      <h1><span className="hero-intro-line">Make everyday work feel</span><span className="hero-changing-line"><em className="hero-changing">{typed}<span className="type-cursor" aria-hidden="true">|</span><span className="hero-typing-period">.</span></em></span></h1>
      <p>Invoicing, CVs, QR codes &amp; image tools — free, right on your homepage.</p>
      <div className="hero-cta-stack">
        <a className="button-blue hero-primary" href="/workspace">Open workspace - No sign up needed <span className="hero-sparkle"><Sparkles size={16} fill="currentColor" strokeWidth={2.2}/></span></a>
        <span className="hero-helper">No sign up needed • Save only if you want</span>
        <a className="quiet-link hero-explore-link" href="#tools">Explore tools ↓</a>
      </div>
      <div className="home-proof hero-audience" aria-label="Tools for different everyday users">
        <div>
          <span><Store size={17} fill="currentColor" strokeWidth={2}/>Small businesses</span>
          <span><BriefcaseBusiness size={17} fill="currentColor" strokeWidth={2}/>Freelancers</span>
          <span><Palette size={17} fill="currentColor" strokeWidth={2}/>Content creators</span>
          <span><GraduationCap size={18} fill="currentColor" strokeWidth={2}/>Job seekers</span>
          <span><UserRound size={17} fill="currentColor" strokeWidth={2}/>Everyday users</span>
        </div>
      </div>
    </div>
    <div className="hero-floating-cards" aria-label="Examples of things you can create with UseKit">
      <div className="hero-float-card hero-float-invoice"><div className="hero-float-icon"><Receipt size={19}/></div><div><strong>Invoice #1024</strong><b>$450</b></div><span className="hero-paid">Paid ✓</span></div>
      <div className="hero-float-card hero-float-qr"><div className="hero-float-icon"><QrCode size={21}/></div><div><strong>QR Code Generated</strong><small>Ready to share</small></div></div>
      <div className="hero-float-card hero-float-cv"><div className="hero-float-icon"><FileUser size={20}/></div><div><strong>CV - Sarah J.</strong><small>Downloaded PDF</small></div></div>
      <div className="hero-float-card hero-float-image"><div className="hero-float-icon"><ImageIcon size={20}/></div><div><strong>Image Resized</strong><small>2.4MB → 300KB</small></div></div>
    </div>
  </section>
  <QuickToolsPanel/>
  <section className="toolkit-section" id="tools"><div className="toolkit-heading"><div><span className="section-kicker">ALL TOOLS</span><h2>Find your tool.<br/><em>Find your flow.</em></h2></div><div className="toolkit-intro"><p>Practical tools for business, work and everyday life. Choose what you need and get moving.</p><label className="search-control"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search all tools" aria-label="Search tools"/></label></div></div>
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