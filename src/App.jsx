import React, { useState } from 'react';
import { Camera, ArrowUpRight, ChevronLeft, ChevronRight, Menu, X, Check } from 'lucide-react';

const photos = [
  {src:'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1100&q=85', alt:'Portrait with dramatic makeup'},
  {src:'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85', alt:'Wedding couple dancing'},
  {src:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1100&q=85', alt:'Fashion portrait'},
  {src:'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1100&q=85', alt:'Editorial portrait'},
  {src:'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1100&q=85', alt:'Bride in a flowing dress'},
  {src:'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1100&q=85', alt:'Beauty portrait'}
];
const services = [
  ['01','Wedding Session','Every little detail, every quiet glance and every joyful celebration — captured with feeling.'],
  ['02','Studio Shootings','Creative portraits and editorial sessions shaped by light, mood and personality.'],
  ['03','Video Shooting','Cinematic storytelling that brings the atmosphere and emotion of your day back to life.']
];

/* ====== EDIT THESE ====== */
const CURRENCY = '₹';
const WHATSAPP = '918096735602';   // your WhatsApp number with country code, no + or spaces
const SLOTS = ['10:00 AM','12:00 PM','02:00 PM','04:00 PM','06:00 PM'];
const packages = {
  'Wedding Session': [
    {name:'Essential', price:25000, time:'4 hours', items:['1 photographer','150 edited photos','Online gallery']},
    {name:'Classic', price:45000, time:'8 hours', popular:true, items:['2 photographers','350 edited photos','Online gallery','Printed album (20 pages)']},
    {name:'Premium', price:80000, time:'Full day', items:['2 photographers + assistant','600 edited photos','Pre-wedding shoot','Premium album (40 pages)']}
  ],
  'Studio Shootings': [
    {name:'Portrait', price:3500, time:'1 hour', items:['1 outfit / 1 setup','15 edited photos','Online gallery']},
    {name:'Editorial', price:8000, time:'3 hours', popular:true, items:['3 outfits / setups','40 edited photos','Styling guidance','Online gallery']},
    {name:'Brand & Family', price:15000, time:'Half day', items:['Unlimited setups','80 edited photos','Props and backdrops','Online gallery']}
  ],
  'Video Shooting': [
    {name:'Highlight Reel', price:15000, time:'4 hours', items:['1 videographer','2–3 min highlight film','Licensed music']},
    {name:'Cinematic Film', price:35000, time:'8 hours', popular:true, items:['2 videographers','5–7 min cinematic film','Drone shots','Licensed music']},
    {name:'Full Coverage', price:60000, time:'Full day', items:['2 videographers + drone','Full-length film','Highlight reel','Raw footage copy']}
  ]
};
/* ======================== */
const money = n => CURRENCY + n.toLocaleString();
const serviceNames = Object.keys(packages);

function Booking({sel,setSel}){
  const [f,setF]=useState({name:'',phone:'',email:'',date:'',time:'',notes:''});
  const [done,setDone]=useState(null), [err,setErr]=useState('');
  const pk = packages[sel.service].find(p=>p.name===sel.pkg) || packages[sel.service][0];
  const today = new Date().toISOString().split('T')[0];
  const ch = e => setF({...f,[e.target.name]:e.target.value});
  const load = () => { try { return JSON.parse(localStorage.getItem('bookings')||'[]'); } catch { return []; } };
  const submit = e => {
    e.preventDefault(); setErr('');
    if(load().some(b=>b.date===f.date && b.time===f.time)){ setErr('That time slot is already booked. Please choose another.'); return; }
    const b = {id:Date.now(), ...f, service:sel.service, package:pk.name, price:pk.price};
    try { localStorage.setItem('bookings',JSON.stringify([...load(),b])); } catch {}
    setDone(b);
  };
  if(done){
    const msg = `Hello! I'd like to confirm my booking.\nName: ${done.name}\nService: ${done.service} - ${done.package} (${money(done.price)})\nDate: ${done.date} at ${done.time}\nPhone: ${done.phone}${done.notes?'\nNotes: '+done.notes:''}`;
    return <section className="booking section" id="booking"><div className="booking-done"><Check size={34}/><h2>BOOKING REQUEST RECEIVED</h2>
      <p>Thank you, {done.name}. We have noted your <b>{done.service} – {done.package}</b> session on <b>{done.date}</b> at <b>{done.time}</b>. Total: <b>{money(done.price)}</b>.</p>
      <p>Tap below to send the details to us on WhatsApp so we can confirm your slot.</p>
      <a className="outline-btn" target="_blank" rel="noreferrer" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`}>CONFIRM ON WHATSAPP <ArrowUpRight size={14}/></a>
      <button className="text-link btn-link" onClick={()=>{setDone(null);setF({name:'',phone:'',email:'',date:'',time:'',notes:''});}}>MAKE ANOTHER BOOKING</button></div></section>;
  }
  return <section className="booking section" id="booking">
    <div className="section-heading"><p className="eyebrow">RESERVE YOUR DATE</p><h2>BOOK A SESSION</h2></div>
    <form className="booking-form" onSubmit={submit}>
      <label>Service<select value={sel.service} onChange={e=>setSel({service:e.target.value,pkg:packages[e.target.value][0].name})}>{serviceNames.map(n=><option key={n}>{n}</option>)}</select></label>
      <label>Package<select value={pk.name} onChange={e=>setSel({...sel,pkg:e.target.value})}>{packages[sel.service].map(p=><option key={p.name} value={p.name}>{p.name} — {money(p.price)}</option>)}</select></label>
      <label>Full name<input required name="name" value={f.name} onChange={ch} placeholder="Your name"/></label>
      <label>Phone<input required name="phone" type="tel" value={f.phone} onChange={ch} placeholder="Phone / WhatsApp number"/></label>
      <label>Email<input required name="email" type="email" value={f.email} onChange={ch} placeholder="you@example.com"/></label>
      <label>Date<input required name="date" type="date" min={today} value={f.date} onChange={ch}/></label>
      <label>Time<select required name="time" value={f.time} onChange={ch}><option value="">Select a time</option>{SLOTS.map(t=><option key={t}>{t}</option>)}</select></label>
      <label className="wide">Notes (venue, ideas, special requests)<textarea name="notes" rows="3" value={f.notes} onChange={ch}/></label>
      <div className="summary wide"><span>{sel.service} · {pk.name} · {pk.time}</span><strong>{money(pk.price)}</strong></div>
      {err && <p className="form-error wide">{err}</p>}
      <button className="outline-btn wide submit-btn" type="submit">REQUEST BOOKING <ArrowUpRight size={14}/></button>
    </form>
  </section>;
}

function App(){
 const [index,setIndex]=useState(0), [menu,setMenu]=useState(false), [sel,setSel]=useState({service:serviceNames[0],pkg:packages[serviceNames[0]][0].name});
 const next=()=>setIndex(i=>(i+1)%photos.length), prev=()=>setIndex(i=>(i-1+photos.length)%photos.length);
 return <div className="site">
  <header className="header">
   <a className="brand" href="#home"><Camera size={19}/><span>ICONI</span></a>
   <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
   <nav className={menu?'nav open':'nav'}>{['Home','About','Portfolio','Services','Pricing','Booking','Contact'].map(x=><a key={x} href={'#'+x.toLowerCase()} onClick={()=>setMenu(false)}>{x}</a>)}</nav>
   <a className="outline-btn top-btn" href="#booking">BOOK A SESSION <ArrowUpRight size={14}/></a>
  </header>
  <main id="home">
    <section className="hero">
  <div className="hero-shade"></div>

  <div className="hero-title">
    <p className="eyebrow">
      PHOTOGRAPHY • MOMENTS • STORIES
    </p>

    <h1>VISION CRAFT PHOTOGRAPHYs</h1>

    <p className="subline">
      PHOTOGRAPHY MOMENTS CAPTURED — NATURALLY
    </p>

    <a href="#portfolio" className="outline-btn">
      EXPLORE PORTFOLIO
      <ArrowUpRight size={14} />
    </a>
  </div>
</section>
<section className="gallery-wrap" id="portfolio">
  <button className="arrow left" onClick={prev}>
    <ChevronLeft />
  </button>

  <div className="gallery">
    {[0, 1, 2].map((n) => (
      <div className="gallery-card" key={n}>
        <img
          src={photos[(index + n) % photos.length].src}
          alt={photos[(index + n) % photos.length].alt}
        />
      </div>
    ))}
  </div>

  <button className="arrow right" onClick={next}>
    <ChevronRight />
  </button>
</section>

<section className="story section" id="about">
  <div className="story-image">
    <img src={photos[5].src} alt="Photography portrait" />
  </div>
  <div className="story-copy">
    <p className="eyebrow">OUR STORY</p>
    <h2>CAPTURING BEAUTIFUL MOMENTS</h2>
    <p>We capture your special moments and turn them into lasting memories.</p>
  </div>
</section>

<section className="services section" id="services">
  <h2>OUR SERVICES</h2>
  <div className="service-grid">
    {services.map(([num, title, desc]) => (
      <article className="service-card" key={num}>
        <span>{num}</span>
        <Camera />
        <h3>{title}</h3>
        <p>{desc}</p>
      </article>
    ))}
  </div>
</section>

<section className="pricing section" id="pricing">
  <h2>PACKAGES & PRICES</h2>
  <div className="price-grid">
    {packages[sel.service].map((p) => (
      <article className="price-card" key={p.name}>
        <h3>{p.name}</h3>
        <h2>{money(p.price)}</h2>
        <p>{p.time}</p>
        <button
          onClick={() => setSel({ ...sel, pkg: p.name })}
          className="outline-btn"
        >
          SELECT PACKAGE
        </button>
      </article>
    ))}
  </div>
</section>

<Booking sel={sel} setSel={setSel} />

</main>

<footer id="contact">
  <h2>VISION CRAFT PHOTOGRAPHY</h2>
  <p>Making memories last, one frame at a time.</p>
  <p>visioncraftphotography444@gmail.com</p>
</footer>

</div>
}

export default App;