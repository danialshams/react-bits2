'use client';
import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import LightRays from '../components/LightRays';
import FadeContent from '../components/FadeContent';
import AccordionGallery from '../components/AccordionGallery';
import TiltedCard, { TiltedCardLayer } from '../components/TiltedCard';
import ChromaGrid from '../components/ChromaGrid';
import StaggeredMenu from '../components/StaggeredMenu';
import MetallicPaint from '../components/MetallicPaint';

const photo = (id) => 'https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w=1400&q=83';
const projects = [
 {image:photo('1511818966892-d7d671e672a2'),label:'معماری / FORM',link:'#work'},
 {image:photo('1600607687939-ce8a6c25118c'),label:'فضا / HABITAT',link:'#work'},
 {image:photo('1608571423902-eed4a5ad8108'),label:'محصول / ESSENCE',link:'#work'},
 {image:photo('1483985988355-763728e1935b'),label:'مد / ATELIER',link:'#work'},
 {image:photo('1486406146926-c627a92ad1ab'),label:'هویت / MONOLITH',link:'#work'}
];
const services=[
 {image:photo('1511818966892-d7d671e672a2'),title:'هویت بصری',subtitle:'01 / BRAND IDENTITY',accent:'#ded4c5'},
 {image:photo('1499951360447-b19be8fe80f5'),title:'توسعه وب',subtitle:'02 / WEB DEVELOPMENT',accent:'#a6c7d9'},
 {image:photo('1494438639946-1ebd1d20bf85'),title:'طراحی تجربه',subtitle:'03 / EXPERIENCE DESIGN',accent:'#d9b8a4'},
 {image:photo('1500530855697-b586d89ba3ee'),title:'داستان‌گویی بصری',subtitle:'04 / VISUAL STORY',accent:'#a3b8a7'},
 {image:photo('1523275335684-37898b6baf30'),title:'فروشگاه دیجیتال',subtitle:'05 / E-COMMERCE',accent:'#b4b1ce'},
 {image:photo('1513364776144-60967b0f800f'),title:'موشن و تعامل',subtitle:'06 / MOTION',accent:'#dbd0b1'}
];
const menuItems=[{label:'خانه',ariaLabel:'خانه',link:'#home'},{label:'نمونه‌کارها',ariaLabel:'نمونه‌کارها',link:'#work'},{label:'خدمات',ariaLabel:'خدمات',link:'#services'},{label:'درباره ما',ariaLabel:'درباره ما',link:'#about'},{label:'تماس',ariaLabel:'تماس',link:'#contact'}];
const socialItems=[{label:'GitHub',link:'https://github.com/danialshams'}];

function Reveal({children, className='', immediate=false, reduced=false}) {
 return reduced ? <div className={className}>{children}</div> : <FadeContent className={className} effect="mist" duration={1.8} ease="power2.out" stagger={.1} threshold={.1} trigger={immediate?'mount':'scroll'}>{children}</FadeContent>;
}
export default function Home(){
 const [mobile,setMobile]=useState(false),[reduced,setReduced]=useState(false);
 useEffect(()=>{
  const m=window.matchMedia('(max-width: 700px)'),r=window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync=()=>{setMobile(m.matches);setReduced(r.matches)};sync();m.addEventListener('change',sync);r.addEventListener('change',sync);
  return ()=>{m.removeEventListener('change',sync);r.removeEventListener('change',sync)};
 },[]);
 useEffect(()=>{if(reduced||mobile)return;const lenis=new Lenis({autoRaf:true,anchors:true,smoothWheel:true});return()=>lenis.destroy()},[reduced,mobile]);
 return <>
 <StaggeredMenu isFixed position="right" items={menuItems} socialItems={socialItems} displaySocials displayItemNumbering logoUrl="/wordmark.svg" menuButtonColor="#ffffff" openMenuButtonColor="#ffffff" colors={['#9b9ba3','#29292f']} accentColor="#b8b8c2" />
 <main id="home">
 <section className="hero">
  <div className="hero-light" aria-hidden="true">{!reduced&&<LightRays raysOrigin="top-center" raysColor="#ffffff" raysSpeed={1} lightSpread={.5} rayLength={3} glow={.6} haze={.25} followMouse={!mobile} mouseInfluence={.1} rayDensity={1} tilt={0} raySharpness={.35} atmosphere={1} intensity={1} fadeDistance={1} saturation={1} noiseAmount={0} distortion={0} pulsating={false} cursorShadow={!mobile} clickPulse={!mobile} intro lightMode={false} maxDevicePixelRatio={mobile?1:1.5}/>}</div>
  <div className="hero-inner">
   <div className="hero-mark" role="img" aria-label="نشان فلزی لومن">{reduced?<img src="/logo.svg" alt="" className="static-logo"/>:<MetallicPaint imageSrc="/logo.svg" color="#ffffff" density={2} softness={.1} dispersion={.3} distortion={.07} edgeBend={.6} angle={70} scale={.6} speed={1} rotation={0} mouseTilt={mobile?0:.5} intro dpr={mobile?1:1.5}/>}</div>
   <Reveal immediate reduced={reduced} className="hero-copy"><p className="eyebrow" dir="ltr">INDEPENDENT DIGITAL STUDIO / 01</p><h1>فراتر از تصویر.<br/><span>نزدیک‌تر به احساس.</span></h1><p className="hero-desc">تلاقی طراحی، تکنولوژی و حرکت؛ تجربه‌ای دیجیتال که در ذهن می‌ماند.</p><a className="pill" href="#work">کشف پروژه‌ها <span aria-hidden="true">↙</span></a></Reveal>
  </div>
  <div className="hero-bottom"><span>طراحی با هدف، حرکت با معنا.</span><a href="#work">اسکرول کنید ↓</a><span dir="ltr">01 — 05</span></div>
 </section>
 <section className="section" id="work">
  <Reveal reduced={reduced} className="section-heading"><span className="eyebrow">01 / SELECTED WORK</span><h2>فرم‌های متفاوت.<br/>یک نگاه مشترک.</h2><p>پنج مسیر برای بیان یک ایده؛ با تصویر، حرکت و جزئیات.</p></Reveal>
  <div className="gallery" dir="ltr"><AccordionGallery key={mobile?'mobile':'desktop'} items={projects} defaultIndex={2} expandRatio={.52} trigger={mobile?'click':'hover'} accentColor="#ffffff" overlayColor="#060010" textColor="#ffffff" grayscale showLabels duration={reduced?0:.6} ease="power3.out" parallax={reduced||mobile?0:.5} tilt={reduced||mobile?0:8} stagger={.06} height={mobile?520:460} gap={10} radius={16} orientation={mobile?'vertical':'horizontal'}/></div>
  <div className="gallery-note"><span>پروژه‌های مفهومی / تصاویر الهام‌بخش</span><span>۰۱ — ۰۵</span></div>
 </section>
 <section className="section feature" id="about">
  <Reveal reduced={reduced} className="section-heading"><span className="eyebrow">02 / OUR APPROACH</span><h2>طراحی، فقط ظاهر نیست.</h2><p>هویت، عملکرد و تعامل باید در کنار هم معنا پیدا کنند.</p></Reveal>
  <div className="feature-grid">{[services[0],services[1],services[5]].map((item,i)=><div className="feature-card" key={item.title}><TiltedCard imageSrc={item.image} altText={item.title} captionText={item.title} containerHeight="350px" containerWidth="100%" imageHeight="350px" imageWidth="100%" rotateAmplitude={reduced||mobile?0:12} scaleOnHover={reduced?1:1.05} glare={.5} shadow={.5}><TiltedCardLayer depth={30}><div className="card-title"><span>0{i+1} /</span><h3>{item.title}</h3></div></TiltedCardLayer></TiltedCard><p>{['هویت‌های متمایز و ماندگار','سایت‌های دقیق، سریع و تعاملی','حرکتی که به تجربه معنا می‌دهد'][i]}</p></div>)}</div>
 </section>
 <section className="section" id="services"><Reveal reduced={reduced} className="section-heading"><span className="eyebrow">03 / WHAT WE DO</span><h2>از ایده تا تجربه.</h2><p>مجموعه‌ای از تخصص‌ها که در کنار هم یک تجربه کامل می‌سازند.</p></Reveal><ChromaGrid items={services} reveal="spotlight" columns={mobile?2:3} minCardWidth={mobile?140:180} gap={12} radius={260} aspectRatio="3 / 2" cardRadius={22} showInfo frame={false} softness={.6} damping={.45} fadeOut={.6} grayscale={mobile?0:1} dim={mobile?0:.12} glow={.5} borderGlow={1}/></section>
 <section className="contact section" id="contact"><Reveal reduced={reduced}><p className="eyebrow">04 / LET'S CREATE</p><h2>چیز متفاوتی<br/>در ذهن داری؟</h2><p>برای مشاهده پروژه‌های توسعه و ارتباط، گیت‌هاب را ببینید.</p><a className="pill" href="https://github.com/danialshams" target="_blank" rel="noreferrer">مشاهده گیت‌هاب ↗</a></Reveal></section>
 </main><footer><span dir="ltr">LUMEN / DESIGN CONCEPT</span><span>نمونه مفهومی طراحی · ساخته شده با React Bits</span><a href="#home">بازگشت به بالا ↑</a></footer>
 </>;
}