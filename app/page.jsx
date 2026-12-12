'use client';
import { useEffect, useState, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import LightRays from '../components/LightRays';
import FadeContent from '../components/FadeContent';
import AccordionGallery from '../components/AccordionGallery';
import TiltedCard, { TiltedCardLayer } from '../components/TiltedCard';
import ChromaGrid from '../components/ChromaGrid';
import StaggeredMenu from '../components/StaggeredMenu';
import MetallicPaint from '../components/MetallicPaint';
import SpecularButton from '../components/SpecularButton';

const photo = (id) => 'https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w=1400&q=83';
const projects = [
 {image:photo('1511818966892-d7d671e672a2'),label:'معماری'},
 {image:photo('1600607687939-ce8a6c25118c'),label:'فضا'},
 {image:photo('1608571423902-eed4a5ad8108'),label:'محصول'},
 {image:photo('1483985988355-763728e1935b'),label:'مد'},
 {image:photo('1486406146926-c627a92ad1ab'),label:'هویت'}
];
const services=[
 {image:photo('1511818966892-d7d671e672a2'),title:'هویت بصری',accent:'#ded4c5'},
 {image:photo('1499951360447-b19be8fe80f5'),title:'توسعه وب',accent:'#a6c7d9'},
 {image:photo('1494438639946-1ebd1d20bf85'),title:'طراحی تجربه',accent:'#d9b8a4'},
 {image:photo('1500530855697-b586d89ba3ee'),title:'داستان‌گویی بصری',accent:'#a3b8a7'},
 {image:photo('1523275335684-37898b6baf30'),title:'فروشگاه دیجیتال',accent:'#b4b1ce'},
 {image:photo('1513364776144-60967b0f800f'),title:'موشن و تعامل',accent:'#dbd0b1'}
];
const menuItems=[{label:'خانه',ariaLabel:'خانه',link:'#home'},{label:'نمونه‌کارها',ariaLabel:'نمونه‌کارها',link:'#work'},{label:'خدمات',ariaLabel:'خدمات',link:'#services'},{label:'درباره ما',ariaLabel:'درباره ما',link:'#about'},{label:'تماس',ariaLabel:'تماس',link:'#contact'}];
const socialItems=[{label:'GitHub',link:'https://github.com/danialshams'}];

function Reveal({children, className='', immediate=false, reduced=false, wait=false, delay=0}) {
 if(wait) return <div className={className} style={{visibility:'hidden'}} inert>{children}</div>;
 return reduced ? <div className={className}>{children}</div> : <FadeContent className={className} effect="mist" duration={1.8} delay={delay} ease="power2.out" stagger={.1} threshold={.1} trigger={immediate?'mount':'scroll'}>{children}</FadeContent>;
}
export default function Home(){
 const [mobile,setMobile]=useState(false),[reduced,setReduced]=useState(false),[coarse,setCoarse]=useState(false);
 const [heroReady,setHeroReady]=useState(false);
 const fallbackTimer=useRef(null);
 const onLightReady=useCallback(status=>{
  if(status==='complete'){clearTimeout(fallbackTimer.current);setHeroReady(true);}
  else if(!fallbackTimer.current){fallbackTimer.current=setTimeout(()=>setHeroReady(true),1800);}
 },[]);
 useEffect(()=>()=>{clearTimeout(fallbackTimer.current);fallbackTimer.current=null;},[]);
 useEffect(()=>{if(reduced){clearTimeout(fallbackTimer.current);setHeroReady(true);}},[reduced]);
 useEffect(()=>{
  const m=window.matchMedia('(max-width: 700px)'),r=window.matchMedia('(prefers-reduced-motion: reduce)'),c=window.matchMedia('(hover: none) and (pointer: coarse)');
  const sync=()=>{setMobile(m.matches);setReduced(r.matches);setCoarse(c.matches)};sync();m.addEventListener('change',sync);r.addEventListener('change',sync);c.addEventListener('change',sync);
  return ()=>{m.removeEventListener('change',sync);r.removeEventListener('change',sync);c.removeEventListener('change',sync)};
 },[]);
 useEffect(()=>{if(reduced||mobile)return;const lenis=new Lenis({autoRaf:true,anchors:true,smoothWheel:true});return()=>lenis.destroy()},[reduced,mobile]);
 return <>
 {heroReady&&<StaggeredMenu isFixed position="right" items={menuItems} socialItems={socialItems} displaySocials displayItemNumbering logoUrl="/wordmark.svg" menuButtonColor="#ffffff" openMenuButtonColor="#ffffff" colors={['#9b9ba3','#29292f']} accentColor="#b8b8c2" />}
 <main id="home">
 <section className="hero" data-intro-state={heroReady?'content':'lighting'}>
  <div className="hero-light" aria-hidden="true">{!reduced&&<LightRays raysOrigin="top-center" raysColor="#ffffff" raysSpeed={1} lightSpread={.5} rayLength={3} glow={.6} haze={.25} followMouse={!mobile} mouseInfluence={.1} rayDensity={1} tilt={0} raySharpness={.35} atmosphere={1} intensity={1} fadeDistance={1} saturation={1} noiseAmount={0} distortion={0} pulsating={false} cursorShadow={!mobile} clickPulse={!mobile} intro onIntroComplete={onLightReady} lightMode={false} maxDevicePixelRatio={mobile?1:1.5}/>}</div>
  <div className="hero-inner">
   <div className="hero-mark" role="img" aria-label="نشان فلزی لومن" style={{visibility:heroReady?'visible':'hidden'}}>{!heroReady?null:reduced?<img src="/logo.svg" alt="" className="static-logo"/>:<MetallicPaint imageSrc="/logo.svg" color="#ffffff" density={2} softness={.1} dispersion={.3} distortion={.07} edgeBend={.6} angle={70} scale={.6} speed={1} rotation={0} mouseTilt={mobile?0:.5} intro dpr={mobile?1:1.5}/>}</div>
   <Reveal immediate reduced={reduced} wait={!heroReady} delay={0.35} className="hero-copy"><h1>فراتر از تصویر.<br/><span>نزدیک‌تر به احساس.</span></h1><p className="hero-desc">تلاقی طراحی، تکنولوژی و حرکت؛ تجربه‌ای دیجیتال که در ذهن می‌ماند.</p><SpecularButton size="lg" radius={18} tint="#ffffff" tintOpacity={0.04} textColor="#f5f5f5" lineColor="#ffffff" baseColor="#525252" intensity={1} idleIntensity={0.35} shineSize={10} shineFade={34} thickness={1.2} glow={1} followMouse={!reduced} proximity={250} onClick={()=>document.getElementById('work')?.scrollIntoView({behavior:reduced?'instant':'smooth'})}>کشف پروژه‌ها</SpecularButton></Reveal>
  </div>
  <div className="hero-bottom" style={{visibility:heroReady?'visible':'hidden'}}><span>طراحی با هدف، حرکت با معنا.</span></div>
 </section>
 <section className="section" id="work">
  <Reveal reduced={reduced} className="section-heading"><h2>فرم‌های متفاوت.<br/>یک نگاه مشترک.</h2><p>پنج مسیر برای بیان یک ایده؛ با تصویر، حرکت و جزئیات.</p></Reveal>
  <div className="gallery" dir="ltr"><AccordionGallery key={mobile?'mobile':'desktop'} items={projects} defaultIndex={2} expandRatio={.52} trigger={coarse?'click':'hover'} accentColor="#ffffff" overlayColor="#060010" textColor="#ffffff" grayscale showLabels duration={reduced?0:.6} ease="power3.out" parallax={reduced?0:.5} tilt={reduced?0:8} stagger={.06} height={mobile?360:460} gap={10} radius={16} orientation={mobile?'vertical':'horizontal'}/></div>
  <div className="gallery-note"><span>پروژه‌های مفهومی / تصاویر الهام‌بخش</span></div>
 </section>
 <section className="section feature" id="about">
  <Reveal reduced={reduced} className="section-heading"><h2>طراحی، فقط ظاهر نیست.</h2><p>هویت، عملکرد و تعامل باید در کنار هم معنا پیدا کنند.</p></Reveal>
  <div className="feature-grid">{[services[0],services[1],services[5]].map((item,i)=><div className="feature-card" key={item.title}><TiltedCard imageSrc={item.image} altText={item.title} captionText={item.title} containerHeight="350px" containerWidth="100%" imageHeight="350px" imageWidth="100%" rotateAmplitude={reduced?0:12} scaleOnHover={reduced?1:1.05} glare={.5} shadow={.5} floating={!reduced} backContent={<div className="card-back"><h3>{item.title}</h3><p>{['هویت‌های متمایز و ماندگار','سایت‌های دقیق، سریع و تعاملی','حرکتی که به تجربه معنا می‌دهد'][i]}</p><small>برای بازگشت دوباره لمس کنید</small></div>}><TiltedCardLayer depth={30}><div className="card-title"><h3>{item.title}</h3><small>برای چرخش کلیک کنید ↻</small></div></TiltedCardLayer></TiltedCard><p>{['هویت‌های متمایز و ماندگار','سایت‌های دقیق، سریع و تعاملی','حرکتی که به تجربه معنا می‌دهد'][i]}</p></div>)}</div>
 </section>
 <section className="section" id="services"><Reveal reduced={reduced} className="section-heading"><h2>از ایده تا تجربه.</h2><p>مجموعه‌ای از تخصص‌ها که در کنار هم یک تجربه کامل می‌سازند.</p></Reveal><ChromaGrid items={services} reveal="spotlight" columns={mobile?2:3} minCardWidth={mobile?140:180} gap={12} radius={260} aspectRatio="3 / 2" cardRadius={22} showInfo frame={false} softness={.6} damping={.45} fadeOut={.6} grayscale={mobile?0:1} dim={mobile?0:.12} glow={.5} borderGlow={1}/></section>
 <section className="contact section" id="contact"><Reveal reduced={reduced}><h2>چیز متفاوتی<br/>در ذهن داری؟</h2><p>برای مشاهده پروژه‌های توسعه و ارتباط، گیت‌هاب را ببینید.</p><a className="pill" href="https://github.com/danialshams" target="_blank" rel="noreferrer">مشاهده گیت‌هاب ↗</a></Reveal></section>
 </main><footer><span dir="ltr">LUMEN</span><span>نمونه مفهومی طراحی · ساخته شده با React Bits</span><a href="#home">بازگشت به بالا ↑</a></footer>
 </>;
}