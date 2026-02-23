import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Phone, Calendar, MessageSquare, CheckCircle2, Activity } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- Components ---

const NoiseOverlay = () => (
  <svg className="noise-overlay">
    <filter id="noiseFilter">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noiseFilter)" />
  </svg>
);

const Navbar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: navRef.current },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-3 rounded-full transition-all duration-500 w-[90%] max-w-5xl text-background bg-transparent border border-transparent [&.nav-scrolled]:bg-background/60 [&.nav-scrolled]:backdrop-blur-xl [&.nav-scrolled]:text-primary [&.nav-scrolled]:border-primary/10"
    >
      <div className="font-bold text-xl tracking-tighter">RingPilot</div>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium">
        <a href="#features" className="hover-lift">Features</a>
        <a href="#philosophy" className="hover-lift">Philosophy</a>
        <a href="#protocol" className="hover-lift">Protocol</a>
      </div>
      <button className="magnetic-btn bg-accent text-primary px-5 py-2 rounded-full font-semibold text-sm flex items-center gap-2">
        Book a demo <ArrowRight size={16} />
      </button>
    </nav>
  );
};

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2,
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[100dvh] w-full overflow-hidden bg-primary flex items-end pb-24 px-6 md:px-12 lg:px-24">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop"
          alt="Dark luxury interior"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl w-full">
        <h1 className="text-background flex flex-col gap-2 mb-8">
          <span className="hero-anim font-sans font-bold text-2xl md:text-4xl tracking-tight uppercase text-accent/80">
            AI Receptionist meets
          </span>
          <span className="hero-anim font-drama italic text-6xl md:text-8xl lg:text-[10rem] leading-[0.9] tracking-tighter">
            Precision.
          </span>
        </h1>
        <p className="hero-anim text-background/70 text-lg md:text-xl max-w-xl mb-10 font-light">
          RingPilot — an AI phone receptionist for Hungarian salons and barbershops that answers every call, books appointments, and stops lost revenue.
        </p>
        <div className="hero-anim">
          <button className="magnetic-btn bg-accent text-primary px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3">
            Book a demo <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

const FeatureCard1 = () => {
  const [cards, setCards] = useState([
    { id: 1, title: "Incoming Call", desc: "Client calling to book a haircut", icon: <Phone size={20} /> },
    { id: 2, title: "AI Answering", desc: "Handling inquiry in fluent Hungarian", icon: <Activity size={20} /> },
    { id: 3, title: "Appointment Set", desc: "Slot confirmed in calendar", icon: <CheckCircle2 size={20} /> },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const newCards = [...prev];
        const last = newCards.pop();
        newCards.unshift(last);
        return newCards;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-background border border-primary/10 rounded-[2rem] p-8 shadow-xl flex flex-col h-[400px] relative overflow-hidden">
      <div className="mb-6">
        <h3 className="font-bold text-xl mb-2">24/7 AI Call Answering</h3>
        <p className="text-dark/60 text-sm">Never miss a client call again.</p>
      </div>
      <div className="flex-1 relative flex items-center justify-center">
        {cards.map((card, i) => (
          <div
            key={card.id}
            className="absolute w-full bg-white border border-primary/5 rounded-2xl p-4 shadow-sm transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex items-center gap-4"
            style={{
              transform: `translateY(${(i - 1) * 20}px) scale(${1 - i * 0.05})`,
              opacity: 1 - i * 0.3,
              zIndex: 10 - i,
            }}
          >
            <div className="bg-primary/5 p-3 rounded-full text-primary">{card.icon}</div>
            <div>
              <div className="font-semibold text-sm">{card.title}</div>
              <div className="text-xs text-dark/50">{card.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FeatureCard2 = () => {
  const [text, setText] = useState('');
  const fullText = "Checking availability... Slot found for tomorrow at 14:00. Booking confirmed.";
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        setTimeout(() => { i = 0; }, 2000);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-primary text-background rounded-[2rem] p-8 shadow-xl flex flex-col h-[400px]">
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h3 className="font-bold text-xl mb-2">Instant Appointment Booking</h3>
          <p className="text-background/60 text-sm">Seamless calendar integration.</p>
        </div>
        <div className="flex items-center gap-2 bg-accent/20 text-accent px-3 py-1 rounded-full text-xs font-mono">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Live Feed
        </div>
      </div>
      <div className="flex-1 bg-black/50 rounded-xl p-6 font-mono text-sm text-accent/90 flex items-start">
        <p>
          <span className="text-background/40 mr-2">&gt;</span>
          {text}
          <span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse" />
        </p>
      </div>
    </div>
  );
};

const FeatureCard3 = () => {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const [activeDay, setActiveDay] = useState(3);
  const cursorRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      tl.to(cursorRef.current, { x: 120, y: 60, duration: 1, ease: "power2.inOut" })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
        .call(() => setActiveDay(3))
        .to(cursorRef.current, { x: 200, y: 140, duration: 1, ease: "power2.inOut", delay: 0.5 })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 })
        .to(cursorRef.current, { opacity: 0, duration: 0.3 })
        .set(cursorRef.current, { x: 0, y: 0, opacity: 1 })
        .call(() => setActiveDay(-1));
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-background border border-primary/10 rounded-[2rem] p-8 shadow-xl flex flex-col h-[400px] relative">
      <div className="mb-6">
        <h3 className="font-bold text-xl mb-2">Hungarian-first Voice + SMS</h3>
        <p className="text-dark/60 text-sm">Native follow-ups and reminders.</p>
      </div>
      <div className="flex-1 flex flex-col justify-center relative">
        <div className="grid grid-cols-7 gap-2 mb-6">
          {days.map((d, i) => (
            <div key={i} className={`aspect-square rounded-lg flex items-center justify-center text-xs font-mono transition-colors duration-300 ${activeDay === i ? 'bg-accent text-primary font-bold' : 'bg-primary/5 text-dark/40'}`}>
              {d}
            </div>
          ))}
        </div>
        <div className="bg-primary text-background text-center py-3 rounded-xl text-sm font-medium transition-all duration-300 hover:bg-primary/90">
          Send SMS Reminder
        </div>
        
        {/* Animated Cursor */}
        <div ref={cursorRef} className="absolute top-0 left-0 z-10 pointer-events-none">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.5 3.21V20.8C5.5 21.45 6.27 21.79 6.75 21.35L11.44 17.05C11.62 16.88 11.86 16.79 12.11 16.79H18.5C19.05 16.79 19.5 16.34 19.5 15.79V3.21C19.5 2.66 19.05 2.21 18.5 2.21H6.5C5.95 2.21 5.5 2.66 5.5 3.21Z" fill="#111111" stroke="white" strokeWidth="1.5"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  return (
    <section id="features" className="py-32 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard1 />
        <FeatureCard2 />
        <FeatureCard3 />
      </div>
    </section>
  );
};

const Philosophy = () => {
  const philRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.phil-text', {
        scrollTrigger: {
          trigger: philRef.current,
          start: 'top 60%',
        },
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, philRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={philRef} className="relative py-40 px-6 md:px-12 lg:px-24 bg-primary text-background overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <img src="https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?q=80&w=2000&auto=format&fit=crop" alt="Dark marble texture" className="w-full h-full object-cover" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto">
        <p className="phil-text text-xl md:text-2xl text-background/60 mb-8 font-light">
          Most salons focus on: missing calls while cutting hair.
        </p>
        <h2 className="phil-text font-drama italic text-5xl md:text-7xl lg:text-8xl leading-tight">
          We focus on: <span className="text-accent">capturing every booking</span> automatically.
        </h2>
      </div>
    </section>
  );
};

const ProtocolCard = ({ num, title, desc, animType }) => {
  return (
    <div className="h-[100dvh] w-full flex items-center justify-center sticky top-0 bg-background">
      <div className="max-w-4xl w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <div className="font-mono text-accent text-xl mb-4">[{num}]</div>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">{title}</h3>
          <p className="text-lg text-dark/70 leading-relaxed">{desc}</p>
        </div>
        <div className="order-1 md:order-2 aspect-square bg-primary/5 rounded-[3rem] flex items-center justify-center relative overflow-hidden">
          {animType === 'rotate' && (
            <div className="w-32 h-32 border-4 border-accent/30 rounded-full border-t-accent animate-[spin_4s_linear_infinite]" />
          )}
          {animType === 'scan' && (
            <div className="w-full h-full relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 to-transparent opacity-50" />
              <div className="absolute top-0 left-0 w-full h-1 bg-accent shadow-[0_0_15px_rgba(201,168,76,0.8)] animate-[ping_2s_ease-in-out_infinite]" style={{ animationName: 'scan', animationDuration: '3s', animationIterationCount: 'infinite', animationTimingFunction: 'linear' }} />
              <style>{`@keyframes scan { 0% { top: 0; } 100% { top: 100%; } }`}</style>
            </div>
          )}
          {animType === 'pulse' && (
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <path d="M0 50 L30 50 L40 20 L60 80 L70 50 L100 50" fill="none" stroke="#C9A84C" strokeWidth="2" className="animate-[dash_2s_linear_infinite]" strokeDasharray="200" strokeDashoffset="200" />
              <style>{`@keyframes dash { to { stroke-dashoffset: 0; } }`}</style>
            </svg>
          )}
        </div>
      </div>
    </div>
  );
};

const Protocol = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          endTrigger: cards[i + 1],
          end: 'top top',
          pin: true,
          pinSpacing: false,
        });

        gsap.to(card, {
          scale: 0.9,
          opacity: 0.5,
          filter: 'blur(10px)',
          scrollTrigger: {
            trigger: cards[i + 1],
            start: 'top bottom',
            end: 'top top',
            scrub: true,
          }
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={containerRef} className="relative bg-background">
      <div className="protocol-card">
        <ProtocolCard num="01" title="Connect" desc="Link RingPilot to your existing salon phone number and calendar system in minutes." animType="rotate" />
      </div>
      <div className="protocol-card">
        <ProtocolCard num="02" title="Analyze" desc="The AI learns your services, pricing, and staff schedules to answer questions accurately." animType="scan" />
      </div>
      <div className="protocol-card">
        <ProtocolCard num="03" title="Automate" desc="Calls are answered instantly, appointments booked, and SMS confirmations sent automatically." animType="pulse" />
      </div>
    </section>
  );
};

const Pricing = () => {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Simple, transparent pricing.</h2>
          <p className="text-dark/60 text-lg">Invest in your salon's growth.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Tier 1 */}
          <div className="bg-white border border-primary/10 rounded-[2rem] p-8 shadow-lg">
            <h3 className="text-xl font-bold mb-2">Essential</h3>
            <div className="text-4xl font-drama mb-6">$99<span className="text-lg font-sans text-dark/50">/mo</span></div>
            <ul className="space-y-4 mb-8 text-sm text-dark/80">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> 500 AI Minutes</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Calendar Integration</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Standard Voice</li>
            </ul>
            <button className="w-full py-3 rounded-full border border-primary/20 font-semibold hover:bg-primary/5 transition-colors">Get Started</button>
          </div>

          {/* Tier 2 (Highlighted) */}
          <div className="bg-primary text-background rounded-[2.5rem] p-10 shadow-2xl transform md:scale-105 relative z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Most Popular</div>
            <h3 className="text-xl font-bold mb-2">Performance</h3>
            <div className="text-5xl font-drama mb-6">$199<span className="text-lg font-sans text-background/50">/mo</span></div>
            <ul className="space-y-4 mb-8 text-sm text-background/80">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Unlimited AI Minutes</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Advanced Calendar Sync</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Premium Hungarian Voice</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> SMS Reminders</li>
            </ul>
            <button className="magnetic-btn w-full py-4 rounded-full bg-accent text-primary font-bold text-lg">Book a demo</button>
          </div>

          {/* Tier 3 */}
          <div className="bg-white border border-primary/10 rounded-[2rem] p-8 shadow-lg">
            <h3 className="text-xl font-bold mb-2">Enterprise</h3>
            <div className="text-4xl font-drama mb-6">Custom</div>
            <ul className="space-y-4 mb-8 text-sm text-dark/80">
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Multiple Locations</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Custom Integrations</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-accent" /> Dedicated Support</li>
            </ul>
            <button className="w-full py-3 rounded-full border border-primary/20 font-semibold hover:bg-primary/5 transition-colors">Contact Us</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-primary text-background rounded-t-[4rem] pt-24 pb-12 px-6 md:px-12 lg:px-24 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2">
          <div className="font-bold text-3xl tracking-tighter mb-4">RingPilot</div>
          <p className="text-background/60 max-w-sm mb-8">
            Precision AI reception for Hungarian salons. Never miss a booking again.
          </p>
          <div className="flex items-center gap-3 bg-background/10 w-fit px-4 py-2 rounded-full text-sm font-mono">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            System Operational
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6">Navigation</h4>
          <ul className="space-y-3 text-background/60 text-sm">
            <li><a href="#features" className="hover:text-accent transition-colors">Features</a></li>
            <li><a href="#philosophy" className="hover:text-accent transition-colors">Philosophy</a></li>
            <li><a href="#protocol" className="hover:text-accent transition-colors">Protocol</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Legal</h4>
          <ul className="space-y-3 text-background/60 text-sm">
            <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-background/10 pt-8 text-center text-background/40 text-sm">
        © {new Date().getFullYear()} RingPilot. All rights reserved.
      </div>
    </footer>
  );
};

function App() {
  return (
    <div className="relative w-full min-h-screen">
      <NoiseOverlay />
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Pricing />
      <Footer />
    </div>
  );
}

export default App;