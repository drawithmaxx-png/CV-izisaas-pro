import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Linkedin, Github, Instagram, Download, ArrowRight, X, PenTool, Image, Video, MonitorPlay, Palette, Layers, Box, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const softwareTools = [
  { name: 'Photoshop', iconUrl: '/logos/photoshop.svg', desc: 'Retouche & Création' },
  { name: 'Illustrator', iconUrl: '/logos/illustrator.svg', desc: 'Vectoriel & Logo' },
  { name: 'InDesign', iconUrl: '/logos/indesign.svg', desc: 'Mise en page' },
  { name: 'Premiere Pro', iconUrl: '/logos/premiere.svg', desc: 'Montage Vidéo' },
  { name: 'After Effects', iconUrl: '/logos/aftereffects.svg', desc: 'Motion Design' },
  { name: 'Capcut', iconUrl: '/logos/capcut.svg', desc: 'Montage Rapide' },
  { name: 'Blender', iconUrl: 'https://cdn.simpleicons.org/blender/D4A843', desc: 'Modélisation 3D' },
  { name: 'Clip Studio', iconUrl: '/logos/clipstudio.svg', desc: 'Illustration / BD' },
];

const App = () => {
  const container = useRef(null);
  const [navScrolled, setNavScrolled] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    // Mouse tracker for noise flashlight effect
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    
    // Navbar scroll listener
    const handleScroll = () => {
      setNavScrolled(window.scrollY > 50);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      gsap.from('.hero-elem', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.2
      });

      // About Section text reveal
      gsap.from('.about-text p', {
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 75%',
        },
        y: 30,
        opacity: 0,
        filter: 'blur(8px)',
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out'
      });
      
      gsap.from('.about-title', {
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top 75%',
        },
        x: -30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      // Experience Cards with Blur effect
      gsap.utils.toArray('.exp-card-anim').forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          x: i % 2 === 0 ? -40 : 40,
          opacity: 0,
          filter: 'blur(10px)',
          duration: 1.2,
          ease: 'power3.out'
        });
        
        // Dot pulse
        gsap.from(card.querySelector('.timeline-dot'), {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
          scale: 0,
          opacity: 0,
          duration: 0.6,
          ease: 'back.out(1.7)',
          delay: 0.4
        });
      });

      // Skills Tags
      gsap.from('.skill-tag', {
        scrollTrigger: {
          trigger: '.skills-section',
          start: 'top 80%',
        },
        scale: 0.8,
        opacity: 0,
        y: 20,
        filter: 'blur(5px)',
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.5)'
      });

      // Software Tools Grid
      gsap.utils.toArray('.tool-card').forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 95%',
          },
          y: 30,
          opacity: 0,
          duration: 0.6,
          delay: (i % 4) * 0.1,
          ease: 'power2.out'
        });
      });

      // Education Cards
      gsap.from('.edu-card', {
        scrollTrigger: {
          trigger: '.edu-section',
          start: 'top 85%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });

      // Contact Links
      gsap.from('.contact-link', {
        scrollTrigger: {
          trigger: '.contact-section',
          start: 'top 90%',
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      });
    }, container);

    return () => ctx.revert();
  }, []);

  // Modale Contact
  const ContactModal = () => (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-500 ${isContactOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-primary/80 backdrop-blur-md" onClick={() => setIsContactOpen(false)}></div>
      
      <div className={`relative bg-graphite/90 border border-white/10 p-8 md:p-12 rounded-[2rem] w-full max-w-lg shadow-[0_0_50px_rgba(212,168,67,0.15)] transform transition-all duration-500 delay-100 ${isContactOpen ? 'translate-y-0 scale-100' : 'translate-y-10 scale-95'}`}>
        <button 
          onClick={() => setIsContactOpen(false)}
          className="absolute top-6 right-6 text-white/50 hover:text-accent transition-colors"
        >
          <X size={24} />
        </button>
        
        <h3 className="text-3xl font-instrument italic text-accent mb-2">Démarrer un projet</h3>
        <p className="text-white/60 text-sm mb-8">Remplissez ce formulaire pour me parler de votre vision. Je vous réponds sous 48h.</p>
        
        <form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); setIsContactOpen(false); }}>
          <div>
            <label className="block text-xs font-fira text-white/50 mb-2 uppercase tracking-wider">Entreprise / Client</label>
            <input type="text" required className="w-full bg-primary/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent" placeholder="Nom de votre structure" />
          </div>
          <div>
            <label className="block text-xs font-fira text-white/50 mb-2 uppercase tracking-wider">Email de contact</label>
            <input type="email" required className="w-full bg-primary/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent" placeholder="vous@exemple.com" />
          </div>
          <div>
            <label className="block text-xs font-fira text-white/50 mb-2 uppercase tracking-wider">Description de la tâche</label>
            <textarea required rows="3" className="w-full bg-primary/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent resize-none" placeholder="Décrivez vos besoins, vos objectifs..."></textarea>
          </div>
          <div>
            <label className="block text-xs font-fira text-white/50 mb-2 uppercase tracking-wider">Budget Estimé</label>
            <input type="text" className="w-full bg-primary/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-accent" placeholder="Ex: 500€ - 2000€" />
          </div>
          
          <button type="submit" className="magnetic-btn w-full bg-accent text-primary font-bold text-lg py-4 rounded-xl mt-4 shadow-[0_0_20px_rgba(212,168,67,0.4)]">
            Envoyer la demande
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div ref={container} className="relative bg-primary text-background min-h-screen font-sora">
      <div className="noise-overlay"></div>
      
      {/* Navbar */}
      <nav className={`fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 rounded-[2rem] px-4 md:px-6 py-2 md:py-3 flex items-center gap-4 md:gap-8 ${navScrolled ? 'bg-primary/90 backdrop-blur-xl border border-white/10 shadow-lg w-[90%] max-w-3xl justify-between md:w-auto md:justify-center' : 'bg-transparent w-full md:w-auto justify-between px-6'}`}>
        <div className="text-xl font-bold tracking-tighter text-white">JML</div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-background/70">
          <a href="#about" className="hover:text-accent transition-colors hover-lift">À propos</a>
          <a href="#experience" className="hover:text-accent transition-colors hover-lift">Expérience</a>
          <a href="#skills" className="hover:text-accent transition-colors hover-lift">Compétences</a>
        </div>
        <button onClick={() => setIsContactOpen(true)} className="flex items-center gap-2 bg-accent text-primary px-4 py-2 rounded-full text-xs md:text-sm font-bold magnetic-btn shadow-[0_0_15px_rgba(212,168,67,0.3)]">
          Contact
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center items-center px-4 overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/10 via-primary to-primary pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mt-10">
          <div className="hero-elem w-28 h-28 md:w-40 md:h-40 rounded-full bg-graphite border border-accent/50 mb-6 md:mb-8 flex items-center justify-center overflow-hidden shadow-[0_0_30px_rgba(212,168,67,0.2)]">
            <span className="text-3xl md:text-4xl text-accent/80 font-sora font-bold tracking-tighter">JML</span>
          </div>
          
          <h1 className="hero-elem text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-2 md:mb-4 leading-tight" style={{ textShadow: '0 0 40px rgba(212, 168, 67, 0.4)' }}>
            Jules Maxx Lawson
          </h1>
          
          <h2 className="hero-elem text-xl sm:text-2xl md:text-4xl font-instrument italic text-background/80 mb-6 md:mb-8">
            Directeur Artistique & Vibe Codeur
          </h2>
          
          <div className="hero-elem flex flex-wrap justify-center items-center gap-2 md:gap-4 text-xs md:text-sm font-fira text-accent/80 mb-10 md:mb-12 bg-white/5 px-6 py-2 rounded-full border border-white/10 backdrop-blur-sm">
            <span>9 ans d'expérience</span>
            <span className="text-white/20">•</span>
            <span>Multi-casquettes</span>
            <span className="text-white/20">•</span>
            <span>Lomé, Togo</span>
          </div>
          
          <div className="hero-elem flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4">
            <a href="#cv" className="magnetic-btn flex items-center justify-center gap-2 bg-accent text-primary px-8 py-4 rounded-[2rem] font-bold text-base md:text-lg shadow-[0_0_20px_rgba(212,168,67,0.3)]">
              <Download size={20} />
              Télécharger CV
            </a>
            <button onClick={() => setIsContactOpen(true)} className="magnetic-btn flex items-center justify-center gap-2 bg-transparent border border-white/20 text-white px-8 py-4 rounded-[2rem] font-semibold text-base md:text-lg hover:bg-white/5 transition-colors">
              Démarrer un projet
            </button>
          </div>
        </div>
      </section>

      {/* About Section - Dark/Premium Redesign */}
      <section id="about" className="py-20 md:py-32 px-4 md:px-12 relative z-20">
        <div className="max-w-6xl mx-auto about-section grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start bg-white/5 backdrop-blur-2xl border border-white/10 p-8 md:p-16 rounded-[2rem] md:rounded-[3rem] shadow-2xl">
          <div className="md:col-span-4 about-title">
            <h2 className="text-3xl md:text-5xl font-instrument italic text-accent">Le Manifeste</h2>
          </div>
          
          <div className="hidden md:block md:col-span-1 w-[1px] h-full bg-accent/20"></div>
          
          <div className="md:col-span-7 about-text">
            <p className="text-lg md:text-2xl leading-relaxed text-white/90 font-light mb-6">
              Directeur artistique avec 9 ans d'expérience, j'accompagne les entreprises, les associations, les entrepreneurs et les particuliers à communiquer efficacement.
            </p>
            <p className="text-lg md:text-2xl leading-relaxed text-white/60 font-light">
              Je renforce leurs images à travers de beaux visuels et des stratégies de communication taillées sur mesure. Mon profil hybride d'entrepreneur, illustrateur et vibe codeur me permet d'apporter une vision complète et innovante à chaque projet.
            </p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 md:py-32 px-4 md:px-12 bg-primary text-white relative z-10 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-6xl font-sora font-bold tracking-tight text-center mb-16 md:mb-24">
            Parcours <span className="font-instrument italic font-normal text-accent">Professionnel</span>
          </h2>

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-accent/20 md:-translate-x-1/2"></div>
            
            <div className="flex flex-col gap-12 md:gap-24 pl-12 md:pl-0">
              
              {/* Exp 1 */}
              <div className="exp-card-anim relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-16 items-center">
                <div className="md:text-right">
                  <div className="text-accent font-fira text-xs md:text-sm mb-2">2026</div>
                  <h3 className="text-xl md:text-2xl font-bold mb-1">Vibe Codeur</h3>
                  <div className="text-background/60 text-base md:text-lg mb-4">Programme IziSaas</div>
                  <p className="text-background/50 text-sm md:text-base leading-relaxed md:max-w-md md:ml-auto">
                    Création d'applications et de sites web innovants en utilisant l'IA et les outils de vibe coding sous la supervision d'Amadou Fall.
                  </p>
                </div>
                <div className="absolute left-[-24px] md:left-1/2 top-0 md:top-1/2 w-3 h-3 md:w-4 md:h-4 bg-primary border-2 border-accent rounded-full md:-translate-x-1/2 md:-translate-y-1/2 timeline-dot z-10 shadow-[0_0_15px_rgba(212,168,67,0.6)] mt-2 md:mt-0"></div>
                <div className="hidden md:block"></div>
              </div>

              {/* Exp 2 */}
              <div className="exp-card-anim relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-16 items-center">
                <div className="hidden md:block"></div>
                <div className="absolute left-[-24px] md:left-1/2 top-0 md:top-1/2 w-3 h-3 md:w-4 md:h-4 bg-primary border-2 border-accent rounded-full md:-translate-x-1/2 md:-translate-y-1/2 timeline-dot z-10 shadow-[0_0_15px_rgba(212,168,67,0.6)] mt-2 md:mt-0"></div>
                <div className="text-left">
                  <div className="text-accent font-fira text-xs md:text-sm mb-2">2025</div>
                  <h3 className="text-xl md:text-2xl font-bold mb-1">Directeur Artistique</h3>
                  <div className="text-background/60 text-base md:text-lg mb-4">SIPEN-UEMOA Lomé</div>
                  <p className="text-background/50 text-sm md:text-base leading-relaxed md:max-w-md">
                    Direction artistique complète pour un événement de très grande envergure. Création de l'identité visuelle et supervision du déploiement.
                  </p>
                </div>
              </div>

              {/* Exp 3 */}
              <div className="exp-card-anim relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-16 items-center">
                <div className="md:text-right">
                  <div className="text-accent font-fira text-xs md:text-sm mb-2">2024 - Présent</div>
                  <h3 className="text-xl md:text-2xl font-bold mb-1">Partenaire DA</h3>
                  <div className="text-background/60 text-base md:text-lg mb-4">Konrad Adenauer Stiftung</div>
                  <p className="text-background/50 text-sm md:text-base leading-relaxed md:max-w-md md:ml-auto">
                    Collaboration avec des fondations internationales pour la stratégie de communication et le design graphique.
                  </p>
                </div>
                <div className="absolute left-[-24px] md:left-1/2 top-0 md:top-1/2 w-3 h-3 md:w-4 md:h-4 bg-primary border-2 border-accent rounded-full md:-translate-x-1/2 md:-translate-y-1/2 timeline-dot z-10 shadow-[0_0_15px_rgba(212,168,67,0.6)] mt-2 md:mt-0"></div>
                <div className="hidden md:block"></div>
              </div>

              {/* Exp 4 */}
              <div className="exp-card-anim relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-16 items-center">
                <div className="hidden md:block"></div>
                <div className="absolute left-[-24px] md:left-1/2 top-0 md:top-1/2 w-3 h-3 md:w-4 md:h-4 bg-primary border-2 border-accent rounded-full md:-translate-x-1/2 md:-translate-y-1/2 timeline-dot z-10 shadow-[0_0_15px_rgba(212,168,67,0.6)] mt-2 md:mt-0"></div>
                <div className="text-left">
                  <div className="text-accent font-fira text-xs md:text-sm mb-2">2022 - 2025</div>
                  <h3 className="text-xl md:text-2xl font-bold mb-1">Directeur Artistique</h3>
                  <div className="text-background/60 text-base md:text-lg mb-4">Convention FGB-MFI (Togo)</div>
                  <p className="text-background/50 text-sm md:text-base leading-relaxed md:max-w-md">
                    Gestion de l'image de marque et de la communication visuelle de la convention durant 4 années consécutives.
                  </p>
                </div>
              </div>

              {/* Exp 5 */}
              <div className="exp-card-anim relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-16 items-center">
                <div className="md:text-right">
                  <div className="text-accent font-fira text-xs md:text-sm mb-2">2017 - Présent</div>
                  <h3 className="text-xl md:text-2xl font-bold mb-1">Fondateur & DA</h3>
                  <div className="text-background/60 text-base md:text-lg mb-4">Agence Impact Com</div>
                  <p className="text-background/50 text-sm md:text-base leading-relaxed md:max-w-md md:ml-auto">
                    Création de l'agence. Accompagnement de dizaines de clients dans leur stratégie visuelle.
                  </p>
                </div>
                <div className="absolute left-[-24px] md:left-1/2 top-0 md:top-1/2 w-3 h-3 md:w-4 md:h-4 bg-primary border-2 border-accent rounded-full md:-translate-x-1/2 md:-translate-y-1/2 timeline-dot z-10 shadow-[0_0_15px_rgba(212,168,67,0.6)] mt-2 md:mt-0"></div>
                <div className="hidden md:block"></div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Software Tools Section - Premium Grid */}
      <section className="py-16 md:py-24 px-4 md:px-12 bg-primary relative z-10 tools-section">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-instrument italic text-center mb-12 text-white/80">Maîtrise <span className="text-accent">Logicielle</span></h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {softwareTools.map((tool, index) => (
              <div key={index} className="tool-card bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3 backdrop-blur-sm group hover:border-accent/50 transition-all cursor-pointer">
                <div className="h-12 w-12 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_10px_rgba(212,168,67,0.3)]">
                  <div 
                    className="w-10 h-10 bg-[#D4A843]" 
                    style={{
                      WebkitMaskImage: `url(${tool.iconUrl})`,
                      WebkitMaskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                      maskImage: `url(${tool.iconUrl})`,
                      maskSize: 'contain',
                      maskRepeat: 'no-repeat',
                      maskPosition: 'center'
                    }}
                  />
                </div>
                <div>
                  <h4 className="text-sm md:text-base font-bold text-white mb-1">{tool.name}</h4>
                  <p className="text-xs font-fira text-white/40">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section - Weighted Tags Pattern */}
      <section id="skills" className="py-20 md:py-32 px-4 md:px-12 bg-graphite rounded-[2rem] md:rounded-[3rem] text-white my-10 mx-2 md:mx-6 skills-section relative border border-white/5 shadow-2xl">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-instrument italic mb-12 md:mb-16">Arsenal <span className="text-accent">Créatif</span></h2>
          
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6">
            <div className="skill-tag px-6 py-3 md:px-8 md:py-4 bg-accent text-primary rounded-[2rem] text-lg md:text-2xl font-bold shadow-[0_0_30px_rgba(212,168,67,0.4)]">Direction Artistique</div>
            <div className="skill-tag px-5 py-2 md:px-6 md:py-3 bg-white/10 border border-white/20 rounded-[2rem] text-base md:text-xl font-semibold backdrop-blur-sm">Design Graphique</div>
            <div className="skill-tag px-5 py-2 md:px-6 md:py-3 bg-white/10 border border-white/20 rounded-[2rem] text-base md:text-xl font-semibold backdrop-blur-sm">Stratégie de Com</div>
            <div className="skill-tag px-4 py-2 border border-accent/50 text-accent rounded-[2rem] text-sm md:text-lg">Illustration & BD</div>
            <div className="skill-tag px-4 py-2 border border-accent/50 text-accent rounded-[2rem] text-sm md:text-lg">Vibe Coding</div>
            <div className="skill-tag px-3 py-1.5 bg-primary border border-white/5 rounded-[2rem] text-xs md:text-md text-white/70">Auteur Jeunesse</div>
            <div className="skill-tag px-3 py-1.5 bg-primary border border-white/5 rounded-[2rem] text-xs md:text-md text-white/70">Gestion Marketing</div>
          </div>
        </div>
      </section>

      {/* Education & Hobbies Section */}
      <section className="py-16 md:py-24 px-4 md:px-12 bg-primary text-white edu-section">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <div>
            <h3 className="text-2xl font-instrument italic text-accent mb-6 md:mb-8 border-b border-white/10 pb-4">Fondations</h3>
            <div className="edu-card bg-white/5 p-6 rounded-[2rem] border border-white/5 backdrop-blur-sm">
              <div className="text-accent font-fira text-sm mb-2">2015</div>
              <h4 className="text-lg font-bold mb-1">Études Supérieures</h4>
              <div className="text-background/60 text-sm">Gestion Marketing & Communication</div>
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-instrument italic text-accent mb-6 md:mb-8 border-b border-white/10 pb-4">Inspirations & Loisirs</h3>
            <div className="edu-card flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm">Manga</span>
              <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm">PlayStation</span>
              <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm">Dessin</span>
              <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm">Peinture</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 px-4 md:px-12 bg-graphite border-t border-white/5 text-white rounded-t-[3rem] md:rounded-t-[4rem] relative overflow-hidden contact-section mt-10">
        <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
          <h2 className="text-4xl md:text-7xl font-instrument italic mb-8 md:mb-12">Travaillons <span className="text-accent">ensemble</span></h2>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12 md:mb-16">
            <a href="mailto:contact@example.com" className="contact-link flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary hover:bg-primary/80 border border-white/10 hover:border-accent/50 transition-all hover-lift">
              <Mail size={20} className="md:w-6 md:h-6" />
            </a>
            <a href="#" className="contact-link flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary hover:bg-primary/80 border border-white/10 hover:border-accent/50 transition-all hover-lift">
              <Linkedin size={20} className="md:w-6 md:h-6" />
            </a>
            <a href="#" className="contact-link flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary hover:bg-primary/80 border border-white/10 hover:border-accent/50 transition-all hover-lift">
              <Instagram size={20} className="md:w-6 md:h-6" />
            </a>
            <a href="#" className="contact-link flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary hover:bg-primary/80 border border-white/10 hover:border-accent/50 transition-all hover-lift">
              <Github size={20} className="md:w-6 md:h-6" />
            </a>
          </div>
          
          <button onClick={() => setIsContactOpen(true)} className="magnetic-btn group flex items-center gap-4 bg-accent text-primary px-8 py-4 md:px-10 md:py-5 rounded-[2.5rem] font-bold text-lg md:text-xl shadow-[0_0_20px_rgba(212,168,67,0.3)]">
            Démarrer un projet
            <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-background/50 py-8 px-6 text-center font-fira text-xs md:text-sm flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-8 border-t border-white/5">
        <div>© {new Date().getFullYear()} Jules Maxx Lawson</div>
        <div className="hidden sm:block text-white/10">|</div>
        <div className="flex items-center gap-2">
          Fait avec le vibe coding
          <span className="relative flex h-2 w-2 md:h-3 md:w-3 ml-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 md:h-3 md:w-3 bg-accent"></span>
          </span>
        </div>
      </footer>

      {/* Render Contact Modal */}
      <ContactModal />
    </div>
  );
};

export default App;
