import React from 'react';

const NAV_LINKS = [
  { label: 'Over Amy', href: '#over' },
  { label: 'Behandelingen', href: '#behandelingen' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES = [
  { icon: '💅', name: 'Nagelverzorging', desc: 'Vakkundige verzorging voor gezonde, mooie nagels.' },
  { icon: '✨', name: 'Gelnagels', desc: 'Langdurige gel voor een perfect verzorgde look.' },
  { icon: '💎', name: 'Acrylnagels', desc: 'Sterke acrylnagels op maat van jouw stijl.' },
  { icon: '🌸', name: 'Manicure', desc: 'Volledige handverzorging met aandacht voor detail.' },
  { icon: '🦶', name: 'Pedicure', desc: 'Zachte en grondige voetverzorging.' },
  { icon: '🌿', name: 'Waxing', desc: 'Zachte ontharing voor een gladde, verzorgde huid.' },
  { icon: '👁️', name: 'Wimperextensions', desc: 'Volle, natuurlijke wimpers die blijven.' },
  { icon: '🧖', name: 'Gezichtsbehandelingen', desc: 'Herstellende behandelingen voor een stralende huid.' },
];

const REVIEWS = [
  { name: 'Sarah', text: '"Amy is een schat van een vrouw. Ik kom hier al jaren en word telkens weer verwend. Eerlijke prijzen, warm onthaal en topresultaat."' },
  { name: 'Lien', text: '"Professioneel, rustig en zo vriendelijk. Mijn nagels zijn nog nooit zo mooi geweest. Absoluut een aanrader in Oostende!"' },
  { name: 'Karen', text: '"Amy heeft mijn ingegroeide teennagel perfect behandeld. Ze nam ook de tijd voor mijn dochter van 13 — zo geduldig en zorgzaam. Wij komen nooit meer ergens anders."' },
];

const GALLERY = [
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=500&q=80',
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=450&q=80',
  'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80',
];

const BlossomBg = () => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    {[...Array(6)].map((_, i) => (
      <g key={i} transform={`translate(${i * 18}%, ${i % 2 === 0 ? 10 : 55}%)`} opacity="0.08">
        <path d="M0,0 Q20,-30 40,0 Q20,30 0,0Z" fill="#C4957A" transform={`scale(${1 + i * 0.3})`} />
        <path d="M0,0 Q-20,-30 -40,0 Q-20,30 0,0Z" fill="#C4957A" transform={`scale(${1 + i * 0.3})`} />
        <line x1="0" y1="0" x2="0" y2="40" stroke="#C4957A" strokeWidth="1.5" />
      </g>
    ))}
  </svg>
);

export default function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleForm = e => {
    e.preventDefault();
    alert('Bedankt! We nemen snel contact op.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="bg-[#FAF7F5] text-[#2C2220]" style={{ fontFamily: "'Lato', sans-serif" }}>

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between">
          <a href="#" style={{ fontFamily: "'Playfair Display', serif" }} className={`text-xl font-medium ${scrolled ? 'text-[#2C2220]' : 'text-white'}`}>
            Nails & Beauty Amy
          </a>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} className={`text-sm font-medium hover:text-[#C4957A] transition-colors ${scrolled ? 'text-[#2C2220]' : 'text-white'}`}>{l.label}</a>
            ))}
            <a href="#contact" className="bg-[#C4957A] hover:bg-[#8B6F5E] text-white font-bold tracking-wide py-3 px-6 rounded-full transition-all duration-300 shadow-sm text-sm uppercase">Maak een afspraak</a>
          </div>
          <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span className={`block w-6 h-0.5 transition-all duration-300 ${scrolled ? 'bg-[#2C2220]' : 'bg-white'} ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 transition-all duration-300 ${scrolled ? 'bg-[#2C2220]' : 'bg-white'} ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 transition-all duration-300 ${scrolled ? 'bg-[#2C2220]' : 'bg-white'} ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden fixed inset-0 bg-[#2C2220] flex flex-col items-center justify-center gap-8 z-40">
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-white text-2xl font-medium hover:text-[#C4957A] transition-colors">{l.label}</a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="bg-[#C4957A] text-white font-bold py-4 px-10 rounded-full uppercase tracking-wide mt-4">Maak een afspraak</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="hero" className="relative h-screen flex items-center py-32 px-6 md:px-12 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1920&q=85" alt="Salon Amy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C2220]/60 via-[#2C2220]/30 to-transparent" />
        <div className="relative z-10 max-w-2xl">
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-5xl md:text-7xl font-medium text-white leading-tight mb-6">
            Jouw moment van <em>verzorging</em>, vakkundig gedaan
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-light max-w-lg mb-8 leading-relaxed">
            Al meer dan twintig jaar verwelkomt Amy elke klant met geduld, vakkennis en eerlijke prijzen — in het hart van Oostende.
          </p>
          <div className="flex flex-wrap gap-4 mb-6">
            <a href="#contact" className="bg-[#C4957A] hover:bg-[#8B6F5E] text-white font-bold tracking-wide py-4 px-8 rounded-full transition-all duration-300 shadow-sm hover:shadow-md text-base uppercase">Maak een afspraak</a>
            <a href="#behandelingen" className="border-2 border-white text-white hover:bg-white hover:text-[#C4957A] font-semibold py-3 px-7 rounded-full transition-all duration-300 text-base">Bekijk onze behandelingen</a>
          </div>
          <p className="text-white/80 text-sm">★ 4,9 op Google · 56 beoordelingen</p>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-[#C4957A] py-5 px-6">
        <div className="max-w-5xl mx-auto flex gap-6 overflow-x-auto md:justify-around items-center scrollbar-hide">
          {['★ 4,9/5 op Google', '20+ jaar ervaring', 'Eerlijke prijzen', 'Makkelijk bereikbaar'].map(t => (
            <div key={t} className="text-white font-semibold text-sm whitespace-nowrap flex items-center gap-2 bg-white/10 rounded-full px-5 py-2">{t}</div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="over" className="relative py-20 md:py-28 px-6 md:px-12 overflow-hidden">
        <BlossomBg />
        <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85" alt="Salon sfeer" className="rounded-2xl object-cover shadow-md w-full h-[420px]" />
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-normal mb-6 text-[#2C2220]">Over <em>Amy</em></h2>
            <blockquote className="border-l-4 border-[#C4957A] pl-5 mb-6 italic text-lg text-[#8B6F5E] leading-relaxed">
              "Elke klant verdient aandacht. Niet gehaast, niet oppervlakkig — maar echt."
            </blockquote>
            <p className="text-[#2C2220] leading-relaxed mb-4">Amy opende haar salon in Oostende meer dan twintig jaar geleden met één duidelijke missie: elke vrouw laten voelen dat ze er mag zijn. Geen overhaaste behandelingen, geen onduidelijke prijzen — gewoon eerlijk vakmanschap en oprechte aandacht.</p>
            <p className="text-[#8A7570] leading-relaxed">Vandaag is Nails & Beauty Amy een vertrouwde plek voor honderden klanten uit Oostende en omgeving. Van nagelverzorging tot wimperextensions — alles wordt gedaan met zorg, geduld en trots op het vak.</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="behandelingen" className="py-20 md:py-28 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-normal text-center mb-4">Onze behandelingen</h2>
          <p className="text-center text-[#8A7570] mb-12 max-w-xl mx-auto">Van nagels tot huid — alles met vakkennis en persoonlijke aandacht.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {SERVICES.map(s => (
              <div key={s.name} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-[#FAF7F5] p-7 md:p-9">
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-[#2C2220]">{s.name}</h3>
                <p className="text-[#8A7570] text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href="#contact" className="bg-[#C4957A] hover:bg-[#8B6F5E] text-white font-bold tracking-wide py-4 px-8 rounded-full transition-all duration-300 shadow-sm hover:shadow-md text-base uppercase">Maak een afspraak</a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="reviews" className="py-20 md:py-28 px-6 md:px-12 bg-[#FAF7F5]">
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-normal text-center mb-4">Wat klanten zeggen</h2>
          <p className="text-center text-[#8A7570] mb-8">Meer dan 56 tevreden klanten op Google</p>
          <div className="bg-white rounded-2xl shadow-sm border border-[#FAF7F5] p-7 md:p-9 mb-8 max-w-2xl mx-auto">
            <div className="text-[#C4957A] mb-3 text-lg">★★★★★</div>
            <p className="text-[#2C2220] italic leading-relaxed mb-4">"Amy heeft mijn ingegroeide teennagel perfect behandeld. Ze nam ook de tijd voor mijn dochter van 13 — zo geduldig en zorgzaam. Wij komen nooit meer ergens anders."</p>
            <div className="flex items-center gap-2 text-sm text-[#8A7570]"><span className="font-semibold text-[#2C2220]">Karen</span> · <span>Google</span></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {REVIEWS.slice(0, 2).map(r => (
              <div key={r.name} className="bg-white rounded-2xl shadow-sm border border-[#FAF7F5] p-7">
                <div className="text-[#C4957A] mb-3">★★★★★</div>
                <p className="text-[#2C2220] italic leading-relaxed mb-4">{r.text}</p>
                <div className="flex items-center gap-2 text-sm text-[#8A7570]"><span className="font-semibold text-[#2C2220]">{r.name}</span> · <span>Google</span></div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href="https://g.co/kgs/nails-beauty-amy" target="_blank" rel="noopener noreferrer" className="text-[#C4957A] font-semibold hover:underline text-sm">Lees alle 56 reviews op Google →</a>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-normal text-center mb-10">Resultaten die spreken</h2>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {GALLERY.map((src, i) => (
              <div key={i} className="flex-shrink-0 rounded-2xl overflow-hidden group" style={{ width: i % 2 === 0 ? 280 : 220, height: 300 }}>
                <img src={src} alt={`Behandeling ${i + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="border-2 border-[#C4957A] text-[#C4957A] hover:bg-[#C4957A] hover:text-white font-semibold py-3 px-7 rounded-full transition-all duration-300 text-base">Volg ons op Facebook</a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 md:py-28 px-6 md:px-12 bg-[#FAF7F5]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl font-normal mb-4">Maak een <em>afspraak</em></h2>
            <p className="text-[#8A7570] mb-8 leading-relaxed">Neem contact op of stuur een berichtje. Amy komt zo snel mogelijk bij je terug.</p>
            <div className="space-y-4 text-sm">
              <p className="flex items-center gap-3"><span className="text-[#C4957A] text-lg">📞</span><a href="tel:059508880" className="hover:text-[#C4957A] transition-colors font-medium">059 50 88 80</a></p>
              <p className="flex items-center gap-3"><span className="text-[#C4957A] text-lg">📍</span><span>Mariakerkelaan 2, 8400 Oostende</span></p>
              <p className="flex items-center gap-3"><span className="text-[#C4957A] text-lg">⭐</span><span>4,9/5 · 56 beoordelingen op Google</span></p>
            </div>
          </div>
          <form onSubmit={handleForm} className="space-y-4">
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Jouw naam" required className="w-full bg-[#FAF7F5] border border-[#D9CEC9] rounded-xl px-5 py-3 text-[#2C2220] placeholder-[#8A7570] focus:outline-none focus:ring-2 focus:ring-[#C4957A] transition text-sm" />
            <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="E-mailadres" required className="w-full bg-[#FAF7F5] border border-[#D9CEC9] rounded-xl px-5 py-3 text-[#2C2220] placeholder-[#8A7570] focus:outline-none focus:ring-2 focus:ring-[#C4957A] transition text-sm" />
            <textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Je bericht of gewenste behandeling..." required className="w-full bg-[#FAF7F5] border border-[#D9CEC9] rounded-xl px-5 py-3 text-[#2C2220] placeholder-[#8A7570] focus:outline-none focus:ring-2 focus:ring-[#C4957A] transition text-sm resize-none" />
            <button type="submit" className="w-full bg-[#C4957A] hover:bg-[#8B6F5E] text-white font-bold tracking-wide py-4 px-8 rounded-full transition-all duration-300 shadow-sm hover:shadow-md text-base uppercase">Verstuur bericht</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2C2220] text-white/70 py-10 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <span style={{ fontFamily: "'Playfair Display', serif" }} className="text-white text-lg font-medium">Nails & Beauty Amy</span>
          <span>Mariakerkelaan 2, 8400 Oostende · <a href="tel:059508880" className="hover:text-[#C4957A] transition-colors">059 50 88 80</a></span>
          <span>© {new Date().getFullYear()} Nails & Beauty Amy</span>
        </div>
      </footer>

    </div>
  );
}