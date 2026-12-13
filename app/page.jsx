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

const photo = name => '/cars/'+name+'.webp';
const projects = [
 {image:photo('obsidian'),label:'ابسیدین'},
 {image:photo('silver'),label:'تیتانیوم'},
 {image:photo('crimson'),label:'کریمسون'},
 {image:photo('midnight'),label:'میدنایت'},
 {image:photo('speedster'),label:'اسپیدستر'}
];
const features=[
 {image:photo('cockpit'),title:'کابین راننده‌محور',description:'تلفیق چرم، فیبر کربن و نورپردازی دقیق؛ طراحی شده با تمرکز بر راننده.'},
 {image:photo('brakes'),title:'مهندسی عملکرد',description:'جزئیات رینگ و ترمز با الهام از مهندسی خودروهای پیست.'},
 {image:photo('aero'),title:'آیرودینامیک',description:'خطوط بدنه، بال عقب و دیفیوزر؛ الهام‌گرفته از فرم و جریان هوا.'}
];
const services=[
 {image:photo('body'),title:'طراحی بدنه',accent:'#bbc7db'},
 {image:photo('interior-detail'),title:'فضای داخلی',accent:'#b5ada4'},
 {image:photo('wheel-detail'),title:'جزئیات چرخ',accent:'#e54f50'},
 {image:photo('rear-detail'),title:'هویت نورپردازی',accent:'#e65c61'},
 {image:photo('showroom'),title:'فضای نمایشگاه',accent:'#caaf8c'},
 {image:photo('collection'),title:'مجموعه اختصاصی',accent:'#9caac4'}
];
const menuItems=[{label:'خانه',ariaLabel:'خانه',link:'#home'},{label:'خودروها',ariaLabel:'خودروها',link:'#work'},{label:'مهندسی',ariaLabel:'مهندسی',link:'#about'},{label:'جزئیات',ariaLabel:'جزئیات',link:'#services'},{label:'نمایشگاه',ariaLabel:'نمایشگاه',link:'#contact'}];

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
 {heroReady&&<StaggeredMenu isFixed position="right" items={menuItems} displaySocials={false} displayItemNumbering logoUrl="/wordmark.svg" menuButtonColor="#ffffff" openMenuButtonColor="#ffffff" colors={['#9b9ba3','#29292f']} accentColor="#b8b8c2" />}
 <main id="home">
 <section className="hero" data-intro-state={heroReady?'content':'lighting'}>
  <div className="hero-light" aria-hidden="true">{!reduced&&<LightRays raysOrigin="top-center" raysColor="#ffffff" raysSpeed={1} lightSpread={.5} rayLength={3} glow={.6} haze={.25} followMouse={!mobile} mouseInfluence={.1} rayDensity={1} tilt={0} raySharpness={.35} atmosphere={1} intensity={1} fadeDistance={1} saturation={1} noiseAmount={0} distortion={0} pulsating={false} cursorShadow={!mobile} clickPulse={!mobile} intro onIntroComplete={onLightReady} lightMode={false} maxDevicePixelRatio={mobile?1:1.5}/>}</div>
  <div className="hero-inner">
   <div className="hero-mark" role="img" aria-label="نشان فلزی اپکس" style={{visibility:heroReady?'visible':'hidden'}}>{!heroReady?null:reduced?<img src="/logo.svg" alt="" className="static-logo"/>:<MetallicPaint imageSrc="/logo.svg" color="#ffffff" density={2} softness={.1} dispersion={.3} distortion={.07} edgeBend={.6} angle={70} scale={.6} speed={1} rotation={0} mouseTilt={mobile?0:.5} intro dpr={mobile?1:1.5}/>}</div>
   <Reveal immediate reduced={reduced} wait={!heroReady} delay={0.35} className="hero-copy"><h1>فراتر از سرعت.<br/><span>تجربه‌ای بی‌همتا.</span></h1><p className="hero-desc">به دنیای اپکس خوش آمدید؛ جایی که مهندسی، قدرت و طراحی خودروهای خاص به هم می‌رسند.</p><SpecularButton size="lg" radius={18} tint="#ffffff" tintOpacity={0.04} textColor="#f5f5f5" lineColor="#ffffff" baseColor="#525252" intensity={1} idleIntensity={0.35} shineSize={10} shineFade={34} thickness={1.2} glow={1} followMouse={!reduced} proximity={250} onClick={()=>document.getElementById('work')?.scrollIntoView({behavior:reduced?'instant':'smooth'})}>کشف خودروها</SpecularButton></Reveal>
   <div className="hero-car" aria-hidden="true"><img src={photo('hero')} alt="" width="1672" height="941" fetchPriority="high" decoding="async" /></div>
  </div>
 </section>
 <section className="section" id="work">
  <Reveal reduced={reduced} className="section-heading"><h2>شخصیت‌های متفاوت.<br/>یک اشتیاق مشترک.</h2><p>مجموعه مفهومی خودروهای اپکس؛ پنج شخصیت منحصربه‌فرد با رنگ و طراحی اختصاصی.</p></Reveal>
  <div className="gallery" dir="ltr"><AccordionGallery key={mobile?'mobile':'desktop'} items={projects} defaultIndex={2} expandRatio={.52} trigger={coarse?'click':'hover'} accentColor="#ffffff" overlayColor="#060010" textColor="#ffffff" grayscale={false} showLabels duration={reduced?0:.6} ease="power3.out" parallax={reduced?0:.5} tilt={reduced?0:8} stagger={.06} height={mobile?360:460} gap={10} radius={16} orientation={mobile?'vertical':'horizontal'}/></div>
  
 </section>
 <section className="section feature" id="about">
  <Reveal reduced={reduced} className="section-heading"><h2>مهندسی در هر جزئیات.</h2><p>از کابین تا آیرودینامیک؛ کشف جزئیاتی که شخصیت یک سوپراسپرت را شکل می‌دهند.</p></Reveal>
  <div className="feature-grid">{features.map((item)=><div className="feature-card" key={item.title}><TiltedCard imageSrc={item.image} altText={item.title} captionText={item.title} containerHeight="350px" containerWidth="100%" imageHeight="350px" imageWidth="100%" rotateAmplitude={reduced?0:12} scaleOnHover={reduced?1:1.05} glare={.5} shadow={.5} floating={!reduced} backContent={<div className="card-back"><h3>{item.title}</h3><p>{item.description}</p><small>برای بازگشت دوباره لمس کنید</small></div>}><TiltedCardLayer depth={30}><div className="card-title"><h3>{item.title}</h3><small>برای چرخش کلیک کنید ↻</small></div></TiltedCardLayer></TiltedCard><p>{item.description}</p></div>)}</div>
 </section>
 <section className="section" id="services"><Reveal reduced={reduced} className="section-heading"><h2>زیبایی در جزئیات.</h2><p>نگاهی نزدیک‌تر به فرم، مواد، نور و فضای اختصاصی اپکس.</p></Reveal><ChromaGrid items={services} reveal="spotlight" columns={mobile?2:3} minCardWidth={mobile?140:180} gap={12} radius={260} aspectRatio="3 / 2" cardRadius={22} showInfo frame={false} softness={.6} damping={.45} fadeOut={.6} grayscale={mobile?0:.18} dim={mobile?0:.06} glow={.5} borderGlow={1}/></section>
 <section className="contact section" id="contact"><Reveal reduced={reduced}><h2>به دنیای اپکس<br/>قدم بگذارید.</h2><p>اپکس یک نمایشگاه دیجیتال مفهومی است؛ خودروها و تصاویر برای نمایش طراحی ساخته شده‌اند و آگهی فروش واقعی نیستند.</p><a className="pill" href="#work">مشاهده مجموعه</a></Reveal></section>
 </main><footer><span dir="ltr">APEX</span><span>نمایشگاه مفهومی خودروهای لوکس</span><a href="#home">بازگشت به بالا ↑</a></footer>
 </>;
}