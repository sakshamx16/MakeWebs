import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  MessageCircle,
  Menu as MenuIcon,
  X,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Check,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShoppingBag,
  Sparkles,
  Users,
  ExternalLink,
  Compass,
  Maximize2,
} from 'lucide-react';
import { DemoHeaderBar } from '../DemoHeaderBar';
import { getWhatsAppUrl } from '../../config/agency';
import aureliaHeroImg from '../../assets/images/aurelia_events_hero_1797147968193.jpg';
import aureliaCorporateImg from '../../assets/images/aurelia_events_corporate_1797147967390.jpg';
import aureliaFloralImg from '../../assets/images/aurelia_events_floral_1797147967493.jpg';

interface EventPackage {
  id: string;
  name: string;
  category: 'weddings' | 'corporate' | 'milestones' | 'addons';
  scaleLabel: string;
  price: number;
  unitLabel?: string;
  description: string;
  deliverables: string[];
}

interface EventCartItem {
  id: string;
  name: string;
  scaleLabel: string;
  price: number;
  quantity: number;
}

interface GalleryItem {
  id: string;
  title: string;
  occasion: string;
  guestCount: string;
  summary: string;
  image: string;
}

const EVENT_PACKAGES: EventPackage[] = [
  // Weddings & Sangeet
  {
    id: 'ae-1',
    name: 'Signature Wedding Design & Full Coordination',
    category: 'weddings',
    scaleLabel: 'Up to 350 Guests · 2-Day Coverage',
    price: 125000,
    description:
      'End-to-end wedding direction covering venue layout, bespoke mandap florals, vendor scheduling, hospitality desk, and on-site stage management.',
    deliverables: [
      'Custom moodboard & 3D stage concept',
      'Floral mandap, varmala stage & aisle styling',
      '4-member dedicated on-site coordination crew',
      'Guest RSVP tracking & vendor run-sheet',
    ],
  },
  {
    id: 'ae-2',
    name: 'Intimate Haldi, Mehndi & Garden Sangeet',
    category: 'weddings',
    scaleLabel: '80 – 150 Guests · Single Function',
    price: 42000,
    description:
      'Vibrant daytime or twilight outdoor setup featuring marigold & jasmine installations, brass accents, lounge seating, and acoustic sound.',
    deliverables: [
      'Handcrafted floral backdrop & photo corner',
      'Low-seating cushions, canopies & linen drapes',
      'Ambient warm string lighting setup',
      'Dedicated ceremony timeline coordinator',
    ],
  },
  // Corporate Events
  {
    id: 'ae-3',
    name: 'Corporate Annual Gala & Awards Production',
    category: 'corporate',
    scaleLabel: '100 – 400 Guests · Full Evening',
    price: 88000,
    description:
      'Executive conference dinner and awards stage engineering with geometric LED backdrop, wireless AV rigging, and VIP table hospitality.',
    deliverables: [
      'Custom branded stage backdrop & podium setup',
      'Stage audio, lapel mics & keynote lighting cues',
      'Formal banquet table centerpieces & table cards',
      'Registration desk & badge check-in flow',
    ],
  },
  {
    id: 'ae-4',
    name: 'Brand Launch & Executive Networking Mixer',
    category: 'corporate',
    scaleLabel: '50 – 120 Guests · 4 Hours',
    price: 54000,
    description:
      'Clean architectural styling for product reveals, press previews, and founder mixers with custom display plinths and cocktail lounge zones.',
    deliverables: [
      'Minimalist product showcase plinths & signage',
      'Architectural uplighting in brand palette',
      'Cocktail high-tables with fresh floral accents',
      'Event emcee & press arrival management',
    ],
  },
  // Birthdays & Milestones
  {
    id: 'ae-5',
    name: 'Milestone Dinner & Anniversary Celebration',
    category: 'milestones',
    scaleLabel: '30 – 80 Guests · Private Dining',
    price: 32000,
    description:
      'Refined candlelit long-table banquet featuring fresh garden roses, brass taper candles, custom printed menu cards, and acoustic background music.',
    deliverables: [
      'Long banquet table styling with linen runners',
      'Fresh ivory rose & eucalyptus centerpieces',
      'Personalized printed menus & guest place cards',
      'Warm evening candle & overhead string lights',
    ],
  },
  {
    id: 'ae-6',
    name: 'Curated Birthday & Baby Shower Styling',
    category: 'milestones',
    scaleLabel: '40 – 100 Guests · Indoor / Lawn',
    price: 24000,
    description:
      'Tasteful pastel or botanical celebration design with custom arch backdrop, dessert pedestal display, and coordinated kids or family lounge.',
    deliverables: [
      'Bespoke curved backdrop with custom lettering',
      'Cake table plinths & botanical garland styling',
      'Coordinated seating & welcome easel signage',
      'Setup teardown & post-event cleanup',
    ],
  },
  // Decor & Production Add-ons
  {
    id: 'ae-7',
    name: 'Warm Fairy Canopy & Crystal Chandelier Rig',
    category: 'addons',
    scaleLabel: 'Outdoor Lawn / Terrace · Add-on',
    price: 18500,
    description:
      'Overhead warm-white micro-LED canopy paired with suspended brass chandeliers to transform any courtyard or garden venue after dusk.',
    deliverables: [
      'Full overhead warm-white fairy light canopy',
      '3 suspended crystal & brass chandeliers',
      'Dimmer control for dinner-to-dance transition',
      'On-site electrical & rigging technician',
    ],
  },
  {
    id: 'ae-8',
    name: 'Live Acoustic Duo & Reception Sound System',
    category: 'addons',
    scaleLabel: '3-Hour Live Set · Add-on',
    price: 16000,
    description:
      'Curated vocalist and acoustic guitarist duo with compact line-array sound system suited for cocktail receptions and intimate dinners.',
    deliverables: [
      '3 hours of live acoustic sets (two 75-min blocks)',
      'Clean PA speakers & wireless speech mics',
      'Curated ambient playlist during breaks',
      'Early soundcheck prior to guest arrival',
    ],
  },
  {
    id: 'ae-9',
    name: 'Bespoke Stationery, Seating Chart & Signage Suite',
    category: 'addons',
    scaleLabel: 'Per Event · Custom Print Add-on',
    price: 8500,
    description:
      'Cohesive textured cotton-paper welcome board, acrylic or linen seating chart, table numbers, and guest place cards in your event palette.',
    deliverables: [
      'Welcome board on brushed brass easel',
      'Custom table numbers & dinner menu cards',
      'Calligraphy guest place cards (up to 100)',
      'Digital invite card matching event theme',
    ],
  },
];

const GALLERY_SHOWCASE: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Twilight Courtyard Reception & Floral Mandap',
    occasion: 'Evening Wedding Reception',
    guestCount: '260 Guests',
    summary:
      'Overhead warm fairy canopy, lush ivory rose mandap arch, and candlelit banquet tables across a heritage stone terrace.',
    image: aureliaHeroImg,
  },
  {
    id: 'gal-2',
    title: 'Executive Leadership Gala & Keynote Stage',
    occasion: 'Corporate Awards Night',
    guestCount: '320 Guests',
    summary:
      'Geometric brass stage framing, warm architectural uplighting, crisp charcoal linens, and synchronized AV production.',
    image: aureliaCorporateImg,
  },
  {
    id: 'gal-3',
    title: 'Botanical Long-Table Anniversary Styling',
    occasion: 'Milestone Celebration',
    guestCount: '48 Guests',
    summary:
      'Garden roses, eucalyptus greenery, brushed brass taper candles, and custom calligraphed place cards in soft natural daylight.',
    image: aureliaFloralImg,
  },
];

const PLANNING_APPROACH = [
  {
    step: '01',
    title: 'Brief & Venue Walkthrough',
    desc: 'We review your date, guest count, preferred aesthetic, and tour your shortlisted venue to map lighting, seating capacity, and acoustics.',
  },
  {
    step: '02',
    title: 'Moodboard & Itemized Quote',
    desc: 'You receive a tailored color palette, floral blueprint, and transparent line-by-line budget with zero surprise vendor markups.',
  },
  {
    step: '03',
    title: 'Vendor & Logistics Sync',
    desc: 'Our producers lock timelines with caterers, photographers, decorators, and venue staff under one shared minute-by-minute schedule.',
  },
  {
    step: '04',
    title: 'Calm On-Site Execution',
    desc: 'Our floor team arrives hours ahead of setup and handles every cue, guest arrival, and teardown so hosts can stay fully present.',
  },
];

const formatINR = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

export const AureliaEventsDemo: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedPkgId, setExpandedPkgId] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  // Interactive Event Cart State
  const [cart, setCart] = useState<EventCartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Event Consultation / Checkout Form State
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding / Sangeet');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('100 – 250 Guests');
  const [venueCity, setVenueCity] = useState('');
  const [eventNotes, setEventNotes] = useState('');

  const addToCart = (pkg: EventPackage) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === pkg.id);
      if (existing) {
        return prev.map((item) =>
          item.id === pkg.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: pkg.id,
          name: pkg.name,
          scaleLabel: pkg.scaleLabel,
          price: pkg.price,
          quantity: 1,
        },
      ];
    });
  };

  const updateCartQuantity = (pkgId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === pkgId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (pkgId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== pkgId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalEstimatedAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCombinedCartWhatsApp = () => {
    if (cart.length === 0) return;

    const packageLines = cart
      .map(
        (item) =>
          `• ${item.name}${item.quantity > 1 ? ` x${item.quantity}` : ''} (${formatINR(
            item.price * item.quantity
          )})`
      )
      .join('\n');

    const dateFormatted = eventDate || 'Flexible / Upcoming date';

    let message = `Hi! I would like to request a custom event quote from Aurelia Events for the following selected packages & add-ons:\n\n${packageLines}\n\n*Selected Items:* ${totalItems}\n*Estimated Total:* ${formatINR(
      totalEstimatedAmount
    )}\n*Event Type:* ${eventType}\n*Tentative Date:* ${dateFormatted}\n*Guest Count:* ${guestCount}`;

    if (venueCity.trim()) {
      message += `\n*Venue / City:* ${venueCity.trim()}`;
    }
    if (clientName.trim()) {
      message += `\n*Host Name:* ${clientName.trim()}`;
    }
    if (clientPhone.trim()) {
      message += `\n*Contact Phone:* ${clientPhone.trim()}`;
    }
    if (eventNotes.trim()) {
      message += `\n*Theme / Notes:* ${eventNotes.trim()}`;
    }

    message += `\n\nPlease confirm date availability and next steps for a walkthrough.`;

    window.open(getWhatsAppUrl(message), '_blank');
    setIsCartOpen(false);
  };

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dateFormatted = eventDate || 'To be decided';
    let text = `Hi! I would like to schedule an event consultation with Aurelia Events:\n• Event Type: ${eventType}\n• Tentative Date: ${dateFormatted}\n• Expected Guests: ${guestCount}\n• Host Name: ${clientName || 'Guest'}`;

    if (venueCity.trim()) {
      text += `\n• Venue / Area: ${venueCity.trim()}`;
    }
    if (clientPhone.trim()) {
      text += `\n• Phone: ${clientPhone.trim()}`;
    }
    if (eventNotes.trim()) {
      text += `\n• Notes: ${eventNotes.trim()}`;
    }

    text += `\n\nPlease share available consultation timings.`;
    window.open(getWhatsAppUrl(text), '_blank');
  };

  const categories = [
    { id: 'all', label: 'All Offerings' },
    { id: 'weddings', label: 'Weddings & Sangeet' },
    { id: 'corporate', label: 'Corporate Galas' },
    { id: 'milestones', label: 'Birthdays & Dinners' },
    { id: 'addons', label: 'Decor & Sound Add-ons' },
  ];

  const filteredPackages =
    activeCategory === 'all'
      ? EVENT_PACKAGES
      : EVENT_PACKAGES.filter((pkg) => pkg.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#f8f7f4] text-[#1c2420] font-sans selection:bg-[#16382b] selection:text-[#f8f7f4]">
      {/* 1. Universal Agency Header Bar */}
      <DemoHeaderBar
        demoName="Aurelia Events"
        demoCategory="Wedding & Corporate Event Planner"
        onBack={onBack}
      />

      {/* 2. Event Studio Sticky Navbar */}
      <header className="sticky top-[41px] z-40 bg-[#f8f7f4]/95 backdrop-blur-md border-b border-[#e2ddd3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Clean Brand Wordmark (No cluttered chips/subtitles) */}
          <a href="#ae-home" className="flex items-center gap-2.5 text-left group">
            <div className="w-8 h-8 rounded-full bg-[#16382b] flex items-center justify-center text-[#d9bc82]">
              <Compass className="w-4 h-4" />
            </div>
            <span className="text-xl font-serif font-semibold tracking-tight text-[#16382b]">
              Aurelia Events
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wide uppercase text-[#4a5650]">
            <a href="#ae-home" className="hover:text-[#16382b] transition-colors">Home</a>
            <a href="#ae-packages" className="hover:text-[#16382b] transition-colors">Packages</a>
            <a href="#ae-gallery" className="hover:text-[#16382b] transition-colors">Showcase</a>
            <a href="#ae-approach" className="hover:text-[#16382b] transition-colors">Process</a>
            <a href="#ae-contact" className="hover:text-[#16382b] transition-colors">Contact</a>
          </nav>

          {/* Desktop Actions: Event Cart + Plan CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 bg-white hover:bg-[#f0ede6] border border-[#d6d0c4] rounded-md text-xs font-semibold text-[#16382b] transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-[#9a763a]" />
              <span>Event Cart</span>
              {totalItems > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#16382b] text-[#f8f7f4] font-bold text-[11px] flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <a
              href="#ae-inquire"
              className="px-4 py-2 rounded-md bg-[#16382b] hover:bg-[#1f4c3b] text-[#f8f7f4] font-semibold text-xs tracking-wide transition-colors shadow-sm"
            >
              Check Date
            </a>
          </div>

          {/* Mobile Cart & Menu Buttons */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-md bg-white border border-[#d6d0c4] text-[#16382b]"
              aria-label="Open Event Plan Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#16382b] text-white font-bold text-[10px] flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#16382b]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#e2ddd3] bg-[#f8f7f4] px-4 py-5 space-y-3 text-left text-xs font-semibold uppercase tracking-wider text-[#2d3a34]">
            <a href="#ae-home" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              Home
            </a>
            <a href="#ae-packages" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              Packages & Add-ons
            </a>
            <a href="#ae-gallery" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              Event Showcase
            </a>
            <a href="#ae-approach" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              Planning Process
            </a>
            <a href="#ae-inquire" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              Check Date & Quote
            </a>
            <a href="#ae-contact" onClick={() => setMobileMenuOpen(false)} className="block py-1.5">
              Studio Contact
            </a>
            <div className="pt-3 border-t border-[#e2ddd3]">
              <a
                href="#ae-inquire"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-2.5 bg-[#16382b] text-white font-semibold rounded-md block text-center"
              >
                Schedule Walkthrough
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 3. Editorial Hero Section */}
      <section id="ae-home" className="bg-[#16382b] text-[#f8f7f4] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 text-left space-y-6">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d9bc82]">
                Weddings · Corporate Galas · Milestone Dinners
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-medium tracking-tight leading-[1.08] text-white">
                Thoughtfully Designed.
                <span className="block text-[#d9bc82] italic font-normal mt-1">
                  Seamlessly Hosted.
                </span>
              </h1>

              <p className="text-sm sm:text-base text-[#cbd6cf] leading-relaxed max-w-xl">
                Aurelia Events designs and produces weddings, executive conferences, and private celebrations. Browse transparent package rates, combine decor add-ons into your plan, and confirm dates directly on WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#ae-packages"
                  className="px-6 py-3 rounded-md bg-[#d9bc82] hover:bg-[#e4ca96] text-[#11241c] font-bold text-xs uppercase tracking-wider transition-colors flex items-center gap-1.5 shadow-md"
                >
                  <span>Explore Packages</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a
                  href={getWhatsAppUrl(
                    'Hi! I would like to inquire about event planning packages and date availability with Aurelia Events.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-md bg-white/10 hover:bg-white/15 border border-white/25 text-white font-semibold text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#d9bc82]" />
                  <span>Plan on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Dominant Hero Visual */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] border border-white/15 shadow-2xl">
                <img
                  src={aureliaHeroImg}
                  alt="Aurelia Events twilight garden wedding reception with fairy light canopy"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e231b]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                  <span className="font-serif italic text-sm">Twilight Garden Reception · 260 Guests</span>
                  <span className="text-[11px] uppercase tracking-wider text-[#d9bc82] font-semibold">
                    Full Production
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Capabilities Row below Split */}
          <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6 text-left text-xs">
            <div>
              <div className="font-serif text-base text-white font-medium">Custom Floral & Stage</div>
              <div className="text-[#b8c6be] mt-0.5">Tailored architectural decor</div>
            </div>
            <div>
              <div className="font-serif text-base text-white font-medium">Itemized Transparency</div>
              <div className="text-[#b8c6be] mt-0.5">Clear upfront package pricing</div>
            </div>
            <div>
              <div className="font-serif text-base text-white font-medium">Dedicated Floor Crew</div>
              <div className="text-[#b8c6be] mt-0.5">Single point of contact all day</div>
            </div>
            <div>
              <div className="font-serif text-base text-white font-medium">Studio Consultations</div>
              <div className="text-[#b8c6be] mt-0.5">Tue – Sun · 10:30 AM – 7:30 PM</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Packages & Decor Add-ons Catalog */}
      <section id="ae-packages" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="max-w-2xl mx-auto text-center space-y-2 mb-10">
          <span className="text-xs font-bold tracking-[0.2em] text-[#9a763a] uppercase">
            Curated Event Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight text-[#16382b]">
            Packages & Production Add-ons
          </h2>
          <p className="text-xs sm:text-sm text-[#56635c]">
            Filter by celebration type, inspect what each tier includes, and tap &quot;Add to Cart&quot; to combine packages and decor add-ons into one WhatsApp quote request.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#16382b] text-white shadow-sm'
                  : 'bg-white text-[#4a5650] hover:text-[#16382b] border border-[#dcd6ca] hover:border-[#16382b]/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {filteredPackages.map((pkg) => {
            const isExpanded = expandedPkgId === pkg.id;
            const cartItem = cart.find((c) => c.id === pkg.id);

            return (
              <div
                key={pkg.id}
                className="bg-white border border-[#e2ddd3] rounded-xl p-6 flex flex-col justify-between hover:border-[#b89352] transition-all shadow-sm"
              >
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9a763a]">
                    {pkg.scaleLabel}
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-[#16382b] mt-1 leading-snug">
                    {pkg.name}
                  </h3>
                  <div className="mt-2 text-xl font-bold text-[#1c2420] tabular-nums">
                    {formatINR(pkg.price)}
                    <span className="text-xs font-normal text-[#67746d] ml-1">est. base</span>
                  </div>

                  <p className="mt-3 text-xs text-[#56635c] leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Deliverables Accordion */}
                  <button
                    onClick={() => setExpandedPkgId(isExpanded ? null : pkg.id)}
                    className="mt-4 text-xs font-semibold text-[#16382b] hover:text-[#9a763a] flex items-center gap-1 transition-colors"
                  >
                    <span>{isExpanded ? 'Hide Deliverables' : 'View Included Deliverables'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-[#ece8df] space-y-2 text-xs text-[#3b4740]">
                      {pkg.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#16382b] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Cart Actions */}
                <div className="mt-6 pt-4 border-t border-[#ece8df] flex items-center justify-between gap-3">
                  {cartItem ? (
                    <div className="w-full flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-[#16382b]/30 rounded-md bg-[#f4f7f5]">
                        <button
                          onClick={() => updateCartQuantity(pkg.id, -1)}
                          className="p-1.5 text-[#16382b] hover:bg-[#e4ece7] rounded-l-md transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-[#16382b] tabular-nums">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(pkg.id, 1)}
                          className="p-1.5 text-[#16382b] hover:bg-[#e4ece7] rounded-r-md transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(pkg.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 hover:text-rose-800 px-2.5 py-1.5 rounded-md hover:bg-rose-50 transition-colors"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="text-[11px] text-[#67746d]">Customizable per venue</span>
                      <button
                        onClick={() => addToCart(pkg)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#16382b] hover:bg-[#1f4c3b] text-white font-semibold text-xs transition-colors shadow-sm"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Event Showcase / Editorial Bento Gallery */}
      <section id="ae-gallery" className="py-20 bg-[#f0ede6] border-y border-[#e2ddd3] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 text-left">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-[#9a763a] uppercase">
                Recent Productions
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#16382b] tracking-tight">
                Spaces Styled & Celebrations Delivered
              </h2>
              <p className="text-xs sm:text-sm text-[#56635c]">
                Tap any showcase card to inspect full lighting, floral, and table architecture details.
              </p>
            </div>
            <a
              href="#ae-inquire"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#16382b] hover:text-[#9a763a] transition-colors shrink-0"
            >
              <span>Request Venue Moodboard</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
            {/* Large Primary Feature Card */}
            <div
              onClick={() => setLightboxItem(GALLERY_SHOWCASE[0])}
              className="lg:col-span-7 bg-white border border-[#e2ddd3] rounded-2xl overflow-hidden cursor-pointer group hover:border-[#b89352] transition-all shadow-sm flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#16382b]">
                <img
                  src={GALLERY_SHOWCASE[0].image}
                  alt={GALLERY_SHOWCASE[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <button
                  type="button"
                  aria-label="Inspect full showcase"
                  className="absolute top-3 right-3 p-2 rounded-lg bg-[#16382b]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#9a763a] font-semibold">
                  <span>{GALLERY_SHOWCASE[0].occasion}</span>
                  <span aria-hidden="true">·</span>
                  <span>{GALLERY_SHOWCASE[0].guestCount}</span>
                </div>
                <h3 className="text-xl font-serif font-semibold text-[#16382b]">
                  {GALLERY_SHOWCASE[0].title}
                </h3>
                <p className="text-xs text-[#56635c] leading-relaxed">
                  {GALLERY_SHOWCASE[0].summary}
                </p>
              </div>
            </div>

            {/* Two Stacked Secondary Showcase Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {GALLERY_SHOWCASE.slice(1).map((item) => (
                <div
                  key={item.id}
                  onClick={() => setLightboxItem(item)}
                  className="bg-white border border-[#e2ddd3] rounded-2xl overflow-hidden cursor-pointer group hover:border-[#b89352] transition-all shadow-sm grid grid-cols-1 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#16382b]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="sm:col-span-7 p-5 flex flex-col justify-center space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#9a763a] font-semibold">
                      <span>{item.occasion}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.guestCount}</span>
                    </div>
                    <h3 className="text-base font-serif font-semibold text-[#16382b] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#56635c] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Planning Process Section */}
      <section id="ae-approach" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="max-w-2xl mx-auto text-center space-y-2 mb-12">
          <span className="text-xs font-bold tracking-[0.2em] text-[#9a763a] uppercase">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#16382b] tracking-tight">
            From First Moodboard to Final Encore
          </h2>
          <p className="text-xs sm:text-sm text-[#56635c]">
            A calm, structured four-stage workflow designed so families and corporate teams never have to chase vendors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {PLANNING_APPROACH.map((phase) => (
            <div
              key={phase.step}
              className="bg-white border border-[#e2ddd3] rounded-xl p-6 space-y-3"
            >
              <div className="text-2xl font-serif font-semibold text-[#b89352]">
                {phase.step}
              </div>
              <h3 className="text-base font-bold text-[#16382b]">
                {phase.title}
              </h3>
              <p className="text-xs text-[#56635c] leading-relaxed">
                {phase.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Event Date Inquiry & Consultation Form */}
      <section id="ae-inquire" className="py-20 bg-[#16382b] text-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-2 mb-10">
            <span className="text-xs font-bold tracking-[0.2em] text-[#d9bc82] uppercase">
              Reserve Your Date
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-medium tracking-tight">
              Check Date Availability & Request a Quote
            </h2>
            <p className="text-xs sm:text-sm text-[#cbd6cf]">
              Share your event details below. Your inquiry opens directly on WhatsApp with an organized summary for our lead planner.
            </p>
          </div>

          <form
            onSubmit={handleConsultationSubmit}
            className="bg-[#112c22] border border-white/15 rounded-2xl p-6 sm:p-8 space-y-5 text-left text-xs shadow-xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#e2ece7] font-semibold mb-1.5">
                  Event Type *
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full bg-[#0d231b] border border-white/20 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-[#d9bc82]"
                >
                  <option>Wedding / Sangeet</option>
                  <option>Corporate Gala / Conference</option>
                  <option>Milestone Birthday / Anniversary</option>
                  <option>Private Dinner / Baby Shower</option>
                </select>
              </div>

              <div>
                <label className="block text-[#e2ece7] font-semibold mb-1.5">
                  Tentative Event Date *
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-[#0d231b] border border-white/20 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-[#d9bc82]"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#e2ece7] font-semibold mb-1.5">
                  Estimated Guest Count *
                </label>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full bg-[#0d231b] border border-white/20 rounded-lg px-3.5 py-2.5 text-white focus:outline-none focus:border-[#d9bc82]"
                >
                  <option>Under 50 Guests</option>
                  <option>50 – 100 Guests</option>
                  <option>100 – 250 Guests</option>
                  <option>250 – 500+ Guests</option>
                </select>
              </div>

              <div>
                <label className="block text-[#e2ece7] font-semibold mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rohan & Meera"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full bg-[#0d231b] border border-white/20 rounded-lg px-3.5 py-2.5 text-white placeholder-[#7f948a] focus:outline-none focus:border-[#d9bc82]"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#e2ece7] font-semibold mb-1.5">
                  Preferred Venue or Area (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Heritage Lawn or Hotel Ballroom"
                  value={venueCity}
                  onChange={(e) => setVenueCity(e.target.value)}
                  className="w-full bg-[#0d231b] border border-white/20 rounded-lg px-3.5 py-2.5 text-white placeholder-[#7f948a] focus:outline-none focus:border-[#d9bc82]"
                />
              </div>

              <div>
                <label className="block text-[#e2ece7] font-semibold mb-1.5">
                  Notes or Theme Idea (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ivory florals, warm fairy lights"
                  value={eventNotes}
                  onChange={(e) => setEventNotes(e.target.value)}
                  className="w-full bg-[#0d231b] border border-white/20 rounded-lg px-3.5 py-2.5 text-white placeholder-[#7f948a] focus:outline-none focus:border-[#d9bc82]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-lg bg-[#d9bc82] hover:bg-[#e4ca96] text-[#11241c] font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Send Event Inquiry on WhatsApp</span>
            </button>
          </form>
        </div>
      </section>

      {/* 8. Studio Location, Hours & Contact (Using XXXXXXXXXX placeholders) */}
      <section id="ae-contact" className="py-20 bg-[#f8f7f4] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-2 mb-12">
            <span className="text-xs font-bold tracking-[0.2em] text-[#9a763a] uppercase">
              Studio Office
            </span>
            <h2 className="text-3xl font-serif font-medium text-[#16382b] tracking-tight">
              Consultation Hours & Location
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-6 rounded-xl bg-white border border-[#e2ddd3] space-y-2.5 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-[#16382b]/10 flex items-center justify-center text-[#16382b]">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#16382b]">Planning Studio</h3>
              <p className="text-xs text-[#56635c] leading-relaxed">
                XXXXXXXXXX
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#16382b] hover:text-[#9a763a] pt-2"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-6 rounded-xl bg-white border border-[#e2ddd3] space-y-2.5 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-[#16382b]/10 flex items-center justify-center text-[#16382b]">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#16382b]">Studio Hours</h3>
              <div className="text-xs text-[#56635c] space-y-1.5">
                <div className="flex justify-between">
                  <span>Tuesday – Sunday:</span>
                  <span className="text-[#16382b] font-semibold">10:30 AM – 7:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Mondays:</span>
                  <span className="text-[#9a763a] font-semibold">By Event Appointment</span>
                </div>
                <div className="text-[11px] text-[#67746d] pt-1">
                  On-site venue visits scheduled mornings & late afternoons.
                </div>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-white border border-[#e2ddd3] space-y-2.5 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-emerald-600/10 flex items-center justify-center text-emerald-700">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#16382b]">Planner Desk</h3>
              <p className="text-xs text-[#56635c]">
                For instant date checks, floral sample books, or custom quotes:
              </p>
              <div className="flex flex-col gap-1.5 pt-1 text-xs">
                <div className="font-semibold text-[#16382b]">XXXXXXXXXX</div>
                <a
                  href={getWhatsAppUrl(
                    'Hi! I would like to speak with the planning desk at Aurelia Events regarding an upcoming event.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Demo Footer */}
      <footer className="py-10 bg-[#11241c] text-[#9eb0a6] text-xs border-t border-[#1f3b2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-serif font-semibold text-white tracking-wider uppercase">
              AURELIA EVENTS
            </span>
            <span>·</span>
            <span>Fictional Portfolio Demo Website</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#ae-home" className="hover:text-white transition-colors">Top</a>
            <a href="#ae-packages" className="hover:text-white transition-colors">Packages</a>
            <a href="#ae-gallery" className="hover:text-white transition-colors">Showcase</a>
            <a href="#ae-inquire" className="hover:text-white transition-colors">Check Date</a>
            <a href="#ae-contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

      {/* 10. MakeWebs Agency Conversion Banner */}
      <div className="bg-[#0b1913] border-t border-[#d9bc82]/30 p-4 sm:p-5 text-white">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <div className="text-xs font-bold text-[#d9bc82] flex items-center justify-center sm:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Want a sleek event planning & package booking website like this?</span>
            </div>
            <div className="text-[11px] text-[#a7b8af] mt-0.5">
              MakeWebs designs custom event planner portfolios with interactive package carts and direct WhatsApp date inquiries.
            </div>
          </div>
          <a
            href={getWhatsAppUrl(
              'Hi! I explored the Aurelia Events planner demo and I want a website like this for my event planning business. Can we discuss?'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-[#d9bc82] hover:bg-[#e4ca96] text-[#11241c] font-bold text-xs rounded-md transition-colors whitespace-nowrap shadow-sm"
          >
            Get My Website
          </a>
        </div>
      </div>

      {/* 11. Floating Sticky Event Plan Cart Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-40 max-w-md w-full animate-in fade-in slide-in-from-bottom-3 duration-300">
          <div className="bg-[#16382b]/95 backdrop-blur-md border border-[#d9bc82]/50 rounded-xl p-3.5 shadow-2xl flex items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#d9bc82]/20 border border-[#d9bc82]/40 flex items-center justify-center text-[#d9bc82] font-bold text-sm">
                {totalItems}
              </div>
              <div>
                <div className="text-xs font-bold text-white">Event Plan Cart</div>
                <div className="text-xs text-[#d9bc82] font-semibold">
                  Est. Total: <span className="font-extrabold text-white">{formatINR(totalEstimatedAmount)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#d9bc82] hover:bg-[#e4ca96] text-[#11241c] font-bold text-xs uppercase tracking-wide transition-colors shadow-md shrink-0"
            >
              <span>Review & Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 12. Interactive Event Plan Cart & Combined WhatsApp Checkout Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#dcd6ca] rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl text-left overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-[#e8e3d9] flex items-center justify-between bg-[#f8f7f4]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#16382b]" />
                <h3 className="text-base font-serif font-semibold text-[#16382b]">
                  Your Event Package Plan
                </h3>
                <span className="text-xs text-[#67746d]">
                  ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                </span>
              </div>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-rose-700 hover:text-rose-800 px-2 py-1 rounded hover:bg-rose-50 transition-colors font-medium"
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded text-[#56635c] hover:text-[#16382b]"
                  aria-label="Close Cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-4 flex-1">
              {cart.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#f0ede6] flex items-center justify-center mx-auto text-[#16382b]">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-bold text-[#16382b]">No packages selected yet</div>
                  <p className="text-xs text-[#56635c] max-w-xs mx-auto">
                    Browse our wedding, corporate, or milestone packages and add decor or sound upgrades to build a combined event quote.
                  </p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      const el = document.getElementById('ae-packages');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-4 py-2 rounded-lg bg-[#16382b] text-white text-xs font-semibold inline-block mt-2"
                  >
                    Browse Packages
                  </button>
                </div>
              ) : (
                <>
                  {/* Selected Items */}
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="p-3.5 rounded-xl bg-[#f8f7f4] border border-[#e2ddd3] flex items-center justify-between gap-3"
                      >
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-bold text-[#16382b] block truncate">
                            {item.name}
                          </span>
                          <div className="text-[11px] text-[#56635c] mt-0.5">
                            {item.scaleLabel} ·{' '}
                            <span className="font-semibold text-[#1c2420]">
                              {formatINR(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <div className="inline-flex items-center border border-[#d6d0c4] rounded-md bg-white">
                            <button
                              onClick={() => updateCartQuantity(item.id, -1)}
                              className="p-1 text-[#16382b] hover:bg-[#f0ede6]"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-[#16382b] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.id, 1)}
                              className="p-1 text-[#16382b] hover:bg-[#f0ede6]"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-1.5 text-[#7c8781] hover:text-rose-700 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Event Details Form inside Cart */}
                  <div className="pt-3 border-t border-[#e8e3d9] space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[#2d3a34] font-semibold mb-1">
                          Event Type
                        </label>
                        <select
                          value={eventType}
                          onChange={(e) => setEventType(e.target.value)}
                          className="w-full bg-white border border-[#d6d0c4] rounded-lg px-3 py-2 text-[#1c2420] focus:outline-none focus:border-[#16382b]"
                        >
                          <option>Wedding / Sangeet</option>
                          <option>Corporate Gala / Conference</option>
                          <option>Milestone Birthday / Anniversary</option>
                          <option>Private Dinner / Baby Shower</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[#2d3a34] font-semibold mb-1">
                          Tentative Date
                        </label>
                        <input
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full bg-white border border-[#d6d0c4] rounded-lg px-3 py-2 text-[#1c2420] focus:outline-none focus:border-[#16382b]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[#2d3a34] font-semibold mb-1">
                          Expected Guest Count
                        </label>
                        <select
                          value={guestCount}
                          onChange={(e) => setGuestCount(e.target.value)}
                          className="w-full bg-white border border-[#d6d0c4] rounded-lg px-3 py-2 text-[#1c2420] focus:outline-none focus:border-[#16382b]"
                        >
                          <option>Under 50 Guests</option>
                          <option>50 – 100 Guests</option>
                          <option>100 – 250 Guests</option>
                          <option>250 – 500+ Guests</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[#2d3a34] font-semibold mb-1">
                          Your Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Rohan & Meera"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full bg-white border border-[#d6d0c4] rounded-lg px-3 py-2 text-[#1c2420] placeholder-[#8e9993] focus:outline-none focus:border-[#16382b]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[#2d3a34] font-semibold mb-1">
                          Venue / City (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Garden Lawn"
                          value={venueCity}
                          onChange={(e) => setVenueCity(e.target.value)}
                          className="w-full bg-white border border-[#d6d0c4] rounded-lg px-3 py-2 text-[#1c2420] placeholder-[#8e9993] focus:outline-none focus:border-[#16382b]"
                        />
                      </div>

                      <div>
                        <label className="block text-[#2d3a34] font-semibold mb-1">
                          Contact Phone (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. XXXXXXXXXX"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          className="w-full bg-white border border-[#d6d0c4] rounded-lg px-3 py-2 text-[#1c2420] placeholder-[#8e9993] focus:outline-none focus:border-[#16382b]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#2d3a34] font-semibold mb-1">
                        Color Palette / Special Notes (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Ivory & sage florals, outdoor mandap"
                        value={eventNotes}
                        onChange={(e) => setEventNotes(e.target.value)}
                        className="w-full bg-white border border-[#d6d0c4] rounded-lg px-3 py-2 text-[#1c2420] placeholder-[#8e9993] focus:outline-none focus:border-[#16382b]"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-[#e8e3d9] bg-[#f8f7f4] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-[#56635c]">
                    <Users className="w-4 h-4 text-[#16382b]" />
                    <span>{guestCount}</span>
                  </div>
                  <div className="text-base font-bold text-[#16382b] tabular-nums">
                    Estimated: {formatINR(totalEstimatedAmount)}
                  </div>
                </div>

                <div className="text-[11px] text-[#56635c] flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>No advance payment online · Customized quote shared on WhatsApp</span>
                </div>

                <button
                  onClick={handleCombinedCartWhatsApp}
                  className="w-full py-3 bg-[#16382b] hover:bg-[#1f4c3b] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg"
                >
                  <MessageCircle className="w-4 h-4 fill-current text-[#d9bc82]" />
                  <span>Send Combined Event Plan via WhatsApp</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 13. Showcase Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#16382b]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/70 text-white hover:bg-black transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#9a763a]">
                  {lightboxItem.occasion} · {lightboxItem.guestCount}
                </div>
                <h3 className="text-xl font-serif font-semibold text-[#16382b]">
                  {lightboxItem.title}
                </h3>
                <p className="text-xs text-[#56635c] leading-relaxed">
                  {lightboxItem.summary}
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Hi! I loved the "${lightboxItem.title}" (${lightboxItem.occasion}) setup in the Aurelia Events showcase. Can we plan something similar?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-[#16382b] hover:bg-[#1f4c3b] text-white font-semibold text-xs whitespace-nowrap flex items-center justify-center gap-1.5 shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#d9bc82]" />
                <span>Request Similar Setup</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
