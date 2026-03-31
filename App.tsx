
import React, { useState, useEffect, useRef } from 'react';
import { Quote, CheckCircle2, ChevronRight, ArrowRight, TrendingUp, Building, Users, ShieldCheck, Mail, Phone, MapPin, Flower, Star, Utensils, Award } from 'lucide-react';
import Navbar from './components/Navbar';
import SectionHeader from './components/SectionHeader';
import { MENU_ITEMS, PHILOSOPHY_CARDS, OPERATIONAL_BENEFITS, BEVERAGES } from './constants';

type Page = 'home' | 'story' | 'menu' | 'franchise' | 'contact';

// Reusable Fade-in Section Component - Using React.FC to ensure children prop is correctly typed for JSX
const FadeInSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            // Once visible, we can stop observing to prevent it from fading out again/re-animating if not desired
            if (domRef.current) observer.unobserve(domRef.current);
          }
        });
      },
      { threshold: 0.1 } // Trigger when 10% of the element is visible
    );

    const current = domRef.current;
    if (current) {
      observer.observe(current);
    }

    return () => {
      if (current) {
        observer.unobserve(current);
      }
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'
        }`}
    >
      {children}
    </div>
  );
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigate = (page: Page) => {
    setCurrentPage(page);
  };

  // --- PAGE COMPONENTS ---

  const HomeView = () => (
    <div className="fade-in">
      {/* Hero Section - No scroll fade needed as it's first view */}
      <section className="relative h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=1920"
            alt="Authentic Idli on Banana Leaf"
            className="w-full h-full object-cover opacity-90 brightness-[0.7]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-templeGreen/90 via-templeGreen/40 to-black/30" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-5xl mt-20">
          <div className="mb-6 flex justify-center">
            <div className="border border-gold/50 p-2 rotate-45 inline-block backdrop-blur-sm">
              <div className="border border-gold/50 p-1">
                <Flower className="text-gold w-6 h-6 -rotate-45" />
              </div>
            </div>
          </div>
          <span className="text-gold/90 text-sm uppercase tracking-[0.5em] font-bold mb-6 block text-shadow">Premium South Indian Dining</span>
          <h1 className="font-serif text-6xl md:text-8xl text-ivory mb-6 tracking-tight drop-shadow-lg">Swami Naivedyam</h1>
          <p className="font-display italic text-2xl md:text-3xl text-gold mb-10 tracking-wide">Where Purity Meets Tradition</p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <button onClick={() => navigate('menu')} className="bg-gold text-templeGreen px-10 py-4 rounded-sm uppercase tracking-widest text-sm font-bold hover:bg-white transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
              View Our Menu
            </button>
            <button onClick={() => navigate('story')} className="border border-ivory text-ivory px-10 py-4 rounded-sm uppercase tracking-widest text-sm font-bold hover:bg-ivory hover:text-templeGreen transition-all hover:-translate-y-1 backdrop-blur-sm">
              The Story
            </button>
          </div>
        </div>
        {/* Decorative Bottom Border */}
        <div className="absolute bottom-0 left-0 w-full h-4 bg-repeat-x opacity-80"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 0L20 10L10 20L0 10z' fill='%23C8A44A' fill-opacity='0.4'/%3E%3C/svg%3E")` }}>
        </div>
      </section>

      {/* Intro Teaser */}
      <FadeInSection>
        <section className="pt-24 pb-12 px-6 bg-white relative">
          <div className="absolute top-0 left-0 w-32 h-32 opacity-10">
            <img src="https://www.svgrepo.com/show/96237/mandala.svg" className="w-full h-full" alt="Mandala" />
          </div>
          <div className="max-w-4xl mx-auto text-center">
            <SectionHeader title="A Sanctuary for Satvik Dining" />
            <p className="text-mutedText text-lg md:text-xl leading-relaxed mb-10 font-light">
              Inspired by the disciplined <span className="text-maroon font-medium">temple kitchens</span> of South India, we bring you food that is both an indulgence and an offering. Every grain is treated with respect, every spice stone-ground to perfection.
            </p>
          </div>
        </section>
      </FadeInSection>

      {/* Philosophy Cards */}
      <FadeInSection>
        <section className="pb-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {PHILOSOPHY_CARDS.map((card, idx) => (
                <div key={idx} className="bg-ivory p-10 shadow-sm border-t-4 border-gold hover:-translate-y-2 transition-transform duration-300 group">
                  <div className="mb-6 bg-white border border-gold/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                    {card.icon}
                  </div>
                  <h3 className="text-xl font-serif text-templeGreen mb-4 text-center">{card.title}</h3>
                  <p className="text-mutedText text-center leading-relaxed text-sm font-light">{card.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <button onClick={() => navigate('story')} className="text-templeGreen font-bold uppercase tracking-widest text-xs flex items-center gap-2 mx-auto hover:gap-4 transition-all border-b border-templeGreen pb-1">
                Read More About Our Roots <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* The Temple Discipline (Dark Section) */}
      <FadeInSection>
        <section className="py-24 bg-templeGreen text-white overflow-hidden relative">
          {/* Background Texture */}
          <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center relative z-10">
            <div>
              <span className="text-gold text-xs uppercase tracking-[0.4em] font-bold block mb-4 flex items-center gap-2">
                <div className="w-8 h-[1px] bg-gold"></div> The Discipline
              </span>
              <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">Authenticity is not an Option, <br /><span className="italic text-gold font-display">It's a Rule.</span></h2>
              <div className="space-y-6 text-white/80 font-light text-lg">
                <p>In our kitchens, shortcuts do not exist. We follow the strict 'Agama' traditions of preparation to ensure every meal is worthy of being an offering.</p>
                <ul className="space-y-5 mt-8">
                  <li className="flex items-start gap-4">
                    <div className="mt-1 min-w-[20px]"><CheckCircle2 className="w-5 h-5 text-gold" /></div>
                    <span>Stone-ground batters fermented naturally for 12 hours.</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-1 min-w-[20px]"><CheckCircle2 className="w-5 h-5 text-gold" /></div>
                    <span>Absolutely no baking soda, artificial colors, or preservatives.</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="mt-1 min-w-[20px]"><CheckCircle2 className="w-5 h-5 text-gold" /></div>
                    <span>Cooked exclusively in pure A2 Ghee and cold-pressed oils.</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-gold/30 translate-x-4 translate-y-4"></div>
              <img src="https://i.ytimg.com/vi/Mdp4-6qGWf0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBtIUABPnk0b6NtaH0seuH6jJdiXw" alt="Authentic Dosa Preparation" className="w-full h-[500px] object-cover relative z-10 shadow-2xl brightness-90 grayscale hover:grayscale-0 transition-all duration-700" />
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Menu Teaser */}
      <FadeInSection>
        <section className="py-24 px-6 bg-kolam border-y border-gold/20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="text-left">
                <span className="text-gold text-xs uppercase tracking-widest font-bold flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-gold"></span> Featured Flavors
                </span>
                <h2 className="font-serif text-4xl text-templeGreen mt-3">Signature Offerings</h2>
              </div>
              <button onClick={() => navigate('menu')} className="flex items-center gap-2 text-maroon font-bold uppercase tracking-widest text-xs hover:text-gold transition-colors">
                Full Menu <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {MENU_ITEMS.slice(0, 3).map((item) => (
                <div key={item.id} className="bg-white p-6 shadow-md hover:shadow-xl transition-all duration-500 group cursor-pointer border-t-4 border-transparent hover:border-gold" onClick={() => navigate('menu')}>
                  <div className="h-64 overflow-hidden mb-6 relative">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <h4 className="font-serif text-xl text-templeGreen mb-2 group-hover:text-maroon transition-colors">{item.name}</h4>
                  <p className="text-mutedText text-sm line-clamp-2 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Testimonials */}
      <FadeInSection>
        <section className="py-24 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <SectionHeader title="Words from our Patrons" centered={true} />
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { text: "It feels less like a restaurant and more like a spiritual experience. The Beetroot Idli is a revelation.", name: "Ananya Iyer", city: "Bangalore" },
                { text: "Finally, a place that respects the ingredients. You can taste the purity in the Ghee Roast.", name: "Rahul Verma", city: "Delhi" },
                { text: "The ambiance transports you to a temple courtyard. Serene, pure, and absolutely delicious.", name: "Meera Krishnan", city: "Chennai" }
              ].map((review, i) => (
                <div key={i} className="bg-ivory p-8 relative">
                  <Quote className="text-gold/20 w-12 h-12 absolute top-4 left-4" />
                  <div className="relative z-10 pt-4">
                    <div className="flex text-gold mb-4 gap-1">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                    <p className="text-mutedText italic mb-6 leading-relaxed">"{review.text}"</p>
                    <div>
                      <h5 className="font-serif text-templeGreen font-bold">{review.name}</h5>
                      <span className="text-xs uppercase tracking-widest text-gold">{review.city}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeInSection>

      {/* Franchise Growth Strip */}
      <FadeInSection>
        <section className="py-16 bg-maroon text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-center md:text-left">
              <h3 className="font-serif text-3xl mb-2">Join the Revolution</h3>
              <p className="text-white/70">Be a part of India's fastest growing satvik fine-casual brand.</p>
            </div>
            <div className="flex gap-12">
              <div className="text-center">
                <div className="text-4xl font-serif font-bold text-gold mb-1">50+</div>
                <div className="text-[10px] uppercase tracking-widest">Outlets Planned</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-serif font-bold text-gold mb-1">12</div>
                <div className="text-[10px] uppercase tracking-widest">Cities Targeted</div>
              </div>
            </div>
            <button onClick={() => navigate('franchise')} className="bg-white text-maroon px-8 py-4 uppercase tracking-widest font-bold text-xs hover:bg-gold hover:text-templeGreen transition-colors shadow-lg">
              Explore Franchise
            </button>
          </div>
        </section>
      </FadeInSection>
    </div>
  );

  const StoryView = () => (
    <div className="fade-in pt-32 bg-ivory bg-kolam">
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Our Sacred Journey" subtitle="Rooted in tradition, blossoming for the modern palate." />
          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
            <div className="bg-white p-10 shadow-lg relative">
              <Quote className="absolute -top-6 -left-6 w-12 h-12 text-gold fill-gold opacity-20" />
              <div className="space-y-6 text-mutedText leading-relaxed">
                <p className="first-letter:text-4xl first-letter:text-templeGreen first-letter:font-serif first-letter:mr-2 float-left">
                  I
                </p>
                <p>
                  nspired by the disciplined temple kitchens of South India, Swami Naivedyam is more than a restaurant—it is a sanctuary for pure, satvik dining. We blend the ancient sanctity of traditional cooking with modern precision and hygiene.
                </p>
                <p>
                  Every dish is prepared with the utmost respect for the ingredients, following time-honored practices that prioritize purity and flavor. Our approach ensures a premium yet accessible positioning, bringing temple-quality food to modern discerning guests.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-gold opacity-30 rotate-3"></div>
              <img src="https://lakshmisharath.com/wp-content/uploads/2015/06/Shirdi-11.jpg" alt="Temple Cooking" className="w-full h-[500px] object-cover shadow-2xl relative z-10" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-32">
            <div className="bg-white p-12 shadow-md border-t-4 border-templeGreen relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-20 h-20 bg-kolam opacity-50 rounded-bl-full"></div>
              <h3 className="font-serif text-3xl text-maroon mb-6">Swami</h3>
              <div className="w-12 h-1 bg-gold mb-6"></div>
              <p className="text-mutedText leading-relaxed">Signifying mastery and leadership. It reflects our devotion to quality and our responsibility towards our guests.</p>
            </div>
            <div className="bg-white p-12 shadow-md border-t-4 border-gold relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-20 h-20 bg-kolam opacity-50 rounded-bl-full"></div>
              <h3 className="font-serif text-3xl text-maroon mb-6">Naivedyam</h3>
              <div className="w-12 h-1 bg-templeGreen mb-6"></div>
              <p className="text-mutedText leading-relaxed">The sacred food offered to the divine. We treat every meal we serve as an offering of our very best.</p>
            </div>
          </div>

          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16 bg-white p-8 md:p-0 shadow-xl md:shadow-none">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" alt="Founder" className="w-full md:w-2/5 h-[400px] object-cover grayscale md:shadow-2xl" />
            <div className="w-full md:w-3/5 md:pr-10">
              <Quote className="w-10 h-10 text-gold mb-6" />
              <h2 className="font-serif text-3xl text-templeGreen mb-2">Bipin Mishra</h2>
              <p className="text-gold text-xs uppercase tracking-[0.3em] font-bold mb-8">Founder & Visionary</p>
              <p className="text-mutedText text-lg italic leading-relaxed font-display border-l-2 border-gold pl-6">
                "Swami Naivedyam was born from a simple realization: while traditional food is abundant, the sanctity of its preparation is often lost in modern commercialization. Our mission is to restore that sanctity."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const MenuView = () => (
    <div className="fade-in pt-32 bg-ivory">
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="The Menu" subtitle="A curated collection of temple-inspired wellness and traditional flavors." />

          <div className="mb-20">
            <div className="flex justify-center mb-10">
              <h3 className="font-serif text-2xl text-templeGreen text-center uppercase tracking-widest border-b-2 border-gold pb-2 inline-block">Signatures & Wellness</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {MENU_ITEMS.map((item) => (
                <div key={item.id} className="group bg-white overflow-hidden shadow-sm hover:shadow-2xl transition-all flex flex-col h-full border border-ivory/50">
                  <div className="relative h-64 overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <span className="text-white text-xs uppercase tracking-widest font-bold">Order Now</span>
                    </div>
                  </div>
                  <div className="p-8">
                    <h4 className="font-serif text-xl text-templeGreen mb-3 group-hover:text-gold transition-colors">{item.name}</h4>
                    <p className="text-mutedText text-sm leading-relaxed mb-6">{item.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map(tag => <span key={tag} className="text-[10px] uppercase tracking-widest bg-templeGreen/5 px-3 py-1 text-templeGreen font-medium">{tag}</span>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-templeGreen text-white p-16 mb-20 relative overflow-hidden rounded-sm shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <h3 className="font-serif text-3xl mb-12 text-center flex items-center justify-center gap-4">
              <span className="h-[1px] w-12 bg-gold opacity-50"></span>
              Temple Beverages
              <span className="h-[1px] w-12 bg-gold opacity-50"></span>
            </h3>
            <div className="grid md:grid-cols-3 gap-12 relative z-10">
              {BEVERAGES.map((bev, idx) => (
                <div key={idx} className="text-center group">
                  <div className="inline-flex p-5 rounded-full border border-gold/30 mb-6 text-gold bg-white/5 group-hover:bg-gold group-hover:text-templeGreen transition-all duration-300 transform group-hover:scale-110 shadow-lg">
                    {bev.icon}
                  </div>
                  <h4 className="font-serif text-xl mb-3 text-gold">{bev.name}</h4>
                  <p className="text-white/80 text-sm font-light leading-relaxed">{bev.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto text-center p-12 border-2 border-double border-gold/30 bg-kolam shadow-inner">
            <span className="text-maroon text-xs uppercase tracking-[0.4em] font-bold block mb-4">The Secret Ingredient</span>
            <h3 className="font-serif text-4xl text-templeGreen mb-6">Our Signature Podi</h3>
            <p className="text-lg text-mutedText italic font-display leading-relaxed">"Prepared centrally with hand-picked spices and traditional roasting techniques, it ensures every outlet serves the same legendary taste."</p>
          </div>
        </div>
      </section>
    </div>
  );

  const FranchiseView = () => (
    <div className="fade-in pt-32 bg-ivory">
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Partner With Us" subtitle="Building a legacy of 50 outlets in 3 years." />

          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <h3 className="font-serif text-2xl text-templeGreen mb-6">Operational Excellence</h3>
              <p className="text-mutedText mb-8 leading-relaxed text-lg">Our model is designed to be <span className="font-semibold text-primaryText">chef-independent</span> and highly scalable through centralized production and rigid SOPs.</p>
              <div className="space-y-4">
                {OPERATIONAL_BENEFITS.map((benefit, idx) => (
                  <div key={idx} className="flex gap-4 items-center bg-white p-5 border-l-4 border-gold shadow-sm hover:translate-x-2 transition-transform">
                    <CheckCircle2 className="w-6 h-6 text-templeGreen" />
                    <span className="text-sm font-bold text-templeGreen uppercase tracking-wider">{benefit.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gold opacity-10 rotate-2 rounded-lg"></div>
              <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800" alt="Kitchen Operations" className="w-full h-[450px] object-cover shadow-xl rounded-sm relative z-10" />
            </div>
          </div>

          <div className="bg-white p-12 md:p-20 text-center mb-32 border border-gold/10 shadow-lg">
            <h3 className="font-serif text-3xl text-templeGreen mb-16">Our Visionary Road Map</h3>
            <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-10 h-10 text-maroon" />
                </div>
                <h4 className="font-bold text-templeGreen uppercase tracking-widest text-sm">Rapid Expansion</h4>
                <p className="text-mutedText text-sm leading-relaxed">Targeting Tier 1 & 2 cities across India with premium placement.</p>
              </div>
              <div className="space-y-4">
                <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center mx-auto mb-6">
                  <Building className="w-10 h-10 text-maroon" />
                </div>
                <h4 className="font-bold text-templeGreen uppercase tracking-widest text-sm">Flexible Formats</h4>
                <p className="text-mutedText text-sm leading-relaxed">From compact QSR modules to expansive fine-casual experiences.</p>
              </div>
              <div className="space-y-4">
                <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-10 h-10 text-maroon" />
                </div>
                <h4 className="font-bold text-templeGreen uppercase tracking-widest text-sm">Partner Prosperity</h4>
                <p className="text-mutedText text-sm leading-relaxed">High-ROI models with end-to-end supply chain support.</p>
              </div>
            </div>
          </div>

          <div className="text-center bg-templeGreen p-16 rounded-sm text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <h3 className="font-serif text-2xl mb-8">Ready to serve the divine?</h3>
              <button onClick={() => navigate('contact')} className="bg-gold text-templeGreen px-12 py-5 rounded-sm uppercase tracking-widest font-bold text-sm hover:bg-white transition-all shadow-2xl">
                Request Franchise Deck
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const ContactView = () => (
    <div className="fade-in pt-32 bg-kolam">
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="Get In Touch" subtitle="Let's bring the purity of tradition to your neighborhood." />
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8 bg-white p-10 shadow-lg border-t-4 border-templeGreen h-fit">
              <div className="flex gap-6 items-start border-b border-ivory pb-8">
                <div className="p-4 bg-templeGreen rounded-sm text-gold shadow-md"><MapPin /></div>
                <div>
                  <h4 className="font-serif text-xl text-templeGreen mb-2">Corporate Office</h4>
                  <p className="text-mutedText font-light">Lotus Green Corporate Tower,<br />Sector 125, Noida - 201301</p>
                </div>
              </div>
              <div className="flex gap-6 items-start border-b border-ivory pb-8">
                <div className="p-4 bg-templeGreen rounded-sm text-gold shadow-md"><Mail /></div>
                <div>
                  <h4 className="font-serif text-xl text-templeGreen mb-2">Email Us</h4>
                  <p className="text-mutedText font-light">info@swaminaivedyam.com<br />partner@swaminaivedyam.com</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="p-4 bg-templeGreen rounded-sm text-gold shadow-md"><Phone /></div>
                <div>
                  <h4 className="font-serif text-xl text-templeGreen mb-2">Call Support</h4>
                  <p className="text-mutedText font-light">+91 98765 43210 (Franchise)<br />+91 120 4455667 (Office)</p>
                </div>
              </div>
            </div>

            <form className="bg-white p-10 shadow-lg border-t-4 border-gold space-y-6">
              <h3 className="font-serif text-2xl text-templeGreen mb-6 flex items-center gap-2">
                Inquiry Form
                <span className="w-12 h-[1px] bg-gold block"></span>
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name" className="w-full p-4 bg-ivory border-b-2 border-transparent focus:border-gold outline-none text-sm transition-colors" />
                <input type="email" placeholder="Email Address" className="w-full p-4 bg-ivory border-b-2 border-transparent focus:border-gold outline-none text-sm transition-colors" />
              </div>
              <select className="w-full p-4 bg-ivory border-b-2 border-transparent focus:border-gold outline-none text-sm text-mutedText">
                <option>Interest Type</option>
                <option>Franchise Opportunity</option>
                <option>General Feedback</option>
                <option>Media Inquiry</option>
              </select>
              <textarea placeholder="Message" rows={4} className="w-full p-4 bg-ivory border-b-2 border-transparent focus:border-gold outline-none text-sm transition-colors"></textarea>
              <button className="w-full bg-templeGreen text-white py-5 uppercase tracking-widest font-bold text-sm hover:bg-maroon transition-all shadow-md">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen font-sans selection:bg-gold selection:text-white bg-ivory">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main>
        {currentPage === 'home' && <HomeView />}
        {currentPage === 'story' && <StoryView />}
        {currentPage === 'menu' && <MenuView />}
        {currentPage === 'franchise' && <FranchiseView />}
        {currentPage === 'contact' && <ContactView />}
      </main>

      <footer className="bg-templeGreen text-white py-20 px-6 mt-20 relative overflow-hidden">
        {/* Decorative Top Border for Footer */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold via-maroon to-gold"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 border-b border-white/10 pb-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h2 onClick={() => navigate('home')} className="font-serif text-3xl mb-4 tracking-widest cursor-pointer hover:text-gold transition-colors">SWAMI NAIVEDYAM</h2>
            <p className="text-white/60 max-w-sm leading-relaxed mb-6 font-light">
              Reimagining the sanctity of South Indian temple dining for the modern world. Where every grain is treated with respect and every meal is an offering.
            </p>
          </div>
          <div>
            <h4 className="text-gold uppercase tracking-widest font-bold text-sm mb-6 flex items-center gap-2">Navigation <span className="w-4 h-[1px] bg-gold"></span></h4>
            <ul className="space-y-4 text-white/70 text-sm">
              <li><button onClick={() => navigate('story')} className="hover:text-gold transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Our Story</button></li>
              <li><button onClick={() => navigate('menu')} className="hover:text-gold transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> The Menu</button></li>
              <li><button onClick={() => navigate('franchise')} className="hover:text-gold transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Franchise</button></li>
              <li><button onClick={() => navigate('contact')} className="hover:text-gold transition-colors flex items-center gap-2"><ChevronRight className="w-3 h-3" /> Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold uppercase tracking-widest font-bold text-sm mb-6 flex items-center gap-2">Partner <span className="w-4 h-[1px] bg-gold"></span></h4>
            <p className="text-white/70 text-sm mb-6 font-light">Ready to bring purity to your city?</p>
            <button onClick={() => navigate('franchise')} className="border border-gold text-gold px-6 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-gold hover:text-templeGreen transition-all">
              Join Our Vision
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-white/40">
          <p>© 2024 Swami Naivedyam. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
